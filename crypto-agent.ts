import { generateText, tool, stepCountIs } from 'ai'
import { google } from '@ai-sdk/google'
import { z } from 'zod'
import axios from 'axios'
import * as dotenv from 'dotenv'

dotenv.config()

// Tool 1: Get Crypto Price
const getCryptoPrice = tool({
  description: 'Get the current price of a cryptocurrency in USD',

  inputSchema: z.object({
    symbol: z
      .string()
      .describe('CoinGecko cryptocurrency ID such as bitcoin, ethereum, solana')
  }),

  execute: async ({ symbol }) => {
    try {
      const coinId = symbol.toLowerCase()

      const response = await axios.get(
        `https://api.coingecko.com/api/v3/simple/price`,
        {
          params: {
            ids: coinId,
            vs_currencies: 'usd',
            include_24hr_change: true
          }
        }
      )

      const data = response.data[coinId]

      if (!data) {
        return {
          success: false,
          error: `Cryptocurrency ${symbol} not found`
        }
      }

      return {
        success: true,
        symbol: symbol.toUpperCase(),
        price: data.usd,
        change24h: data.usd_24h_change
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  }
})

// Tool 2: Calculate Portfolio Value
const calculatePortfolio = tool({
  description: 'Calculate the total value of a cryptocurrency portfolio',

  inputSchema: z.object({
    holdings: z
      .array(
        z.object({
          symbol: z.string(),
          amount: z.number()
        })
      )
      .describe('Array of crypto holdings with symbol and amount')
  }),

  execute: async ({ holdings }) => {
    let totalValue = 0

    const details = []

    for (const holding of holdings) {
      try {
        const coinId = holding.symbol.toLowerCase()

        const response = await axios.get(
          `https://api.coingecko.com/api/v3/simple/price`,
          {
            params: {
              ids: coinId,
              vs_currencies: 'usd'
            }
          }
        )

        const price = response.data[coinId]?.usd || 0

        const value = price * holding.amount

        totalValue += value

        details.push({
          symbol: holding.symbol.toUpperCase(),
          amount: holding.amount,
          pricePerUnit: price,
          totalValue: value
        })
      } catch (error) {
        details.push({
          symbol: holding.symbol.toUpperCase(),
          amount: holding.amount,
          error: 'Could not fetch price'
        })
      }
    }

    return {
      success: true,
      totalValue,
      holdings: details
    }
  }
})

// Main agent function
async function runAgent(userMessage: string) {
  console.log(`\nUser: ${userMessage}`)

  const result = await generateText({
    model: google('gemini-3.5-flash'),

    system: `
      You are a helpful cryptocurrency assistant.

      Rules:
      - Always use getCryptoPrice when the user asks for a current crypto price.
      - Always use calculatePortfolio when the user asks for portfolio value.
      - For comparison questions, call getCryptoPrice for each cryptocurrency.
      - After receiving tool results, give the user a clear natural-language answer.
      - Prices must be based on the tool results, not your own knowledge.
      - Keep answers concise.
    `,

    prompt: userMessage,

    tools: {
      getCryptoPrice,
      calculatePortfolio
    },

    stopWhen: stepCountIs(5)
  })

  console.log(`\nAgent: ${result.text}`)

  console.log('\nTool calls:')

  for (const call of result.toolCalls) {
    console.log(`Tool: ${call.toolName}`)
    console.log('Input:', call.input)
  }

  console.log('\nTool results:')

  for (const toolResult of result.toolResults) {
    console.log(`Tool: ${toolResult.toolName}`)
    console.log('Output:', toolResult.output)
  }

  return result
}

// Test
async function main() {
  await runAgent(
    'What is the current price of Bitcoin?'
  )

  await runAgent(
    'I have 2 BTC, 10 ETH, and 50 SOL. What is my portfolio worth?'
  )

  await runAgent(
    'Compare the prices of Bitcoin and Ethereum'
  )
}

main().catch(console.error)