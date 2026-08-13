# 🤖 Crypto AI Agent

An AI-powered cryptocurrency assistant built with **TypeScript**, the **Vercel AI SDK**, **Google Gemini**, **CoinGecko**, and **Zod**.

The agent can understand natural-language cryptocurrency questions and use external tools to retrieve live cryptocurrency prices and calculate portfolio values.

## ✨ Features

* 💰 Get current cryptocurrency prices
* 📈 Get 24-hour price changes
* 💼 Calculate cryptocurrency portfolio value
* 🔍 Compare cryptocurrency prices
* 🤖 Use Google Gemini for natural-language understanding
* 🛠️ Tool calling with the Vercel AI SDK
* ✅ Input validation with Zod
* 🌐 Live cryptocurrency data from CoinGecko
* 🔐 Environment variables for API credentials

## 🧠 How It Works

The application uses an AI agent with two tools:

### 1. `getCryptoPrice`

Retrieves the current cryptocurrency price in USD and its 24-hour percentage change.

Example:

```text
User:
What is the current price of Bitcoin?
```

The AI decides to call:

```text
getCryptoPrice
```

The tool retrieves the price from CoinGecko and returns the result to the AI.

The AI then generates a natural-language response.

### 2. `calculatePortfolio`

Calculates the total value of a cryptocurrency portfolio.

Example:

```text
User:
I have 2 BTC, 10 ETH, and 50 SOL. What is my portfolio worth?
```

The AI calls the portfolio tool, which retrieves the current prices and calculates:

```text
BTC value
+ ETH value
+ SOL value
----------------
Total portfolio value
```

## 🏗️ Architecture

```text
                    ┌─────────────────┐
                    │      User       │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │   Gemini Model  │
                    │   AI Assistant  │
                    └────────┬────────┘
                             │
                  ┌──────────┴──────────┐
                  │                     │
                  ▼                     ▼
        ┌─────────────────┐   ┌─────────────────────┐
        │ getCryptoPrice  │   │ calculatePortfolio  │
        └────────┬────────┘   └──────────┬──────────┘
                 │                       │
                 └───────────┬───────────┘
                             ▼
                    ┌─────────────────┐
                    │    CoinGecko    │
                    │      API        │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  Tool Results   │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  Gemini Model   │
                    │ Final Response  │
                    └─────────────────┘
```

## 🛠️ Tech Stack

* **TypeScript** — Application development
* **Vercel AI SDK** — AI model and tool calling
* **Google Gemini** — Language model
* **CoinGecko API** — Cryptocurrency market data
* **Zod** — Schema validation
* **Axios** — HTTP requests
* **dotenv** — Environment variable management

## 📋 Prerequisites

Make sure you have:

* Node.js 18+
* npm
* A Google Gemini API key

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/crypto-ai-agent.git
cd crypto-ai-agent
```

Replace `YOUR_USERNAME` with your GitHub username.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file:

```bash
cp .env.example .env
```

Add your Google Gemini API key:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

### 4. Run the application

If your project uses `tsx`:

```bash
npx tsx src/index.ts
```

Or, if you have a script configured:

```bash
npm run dev
```

## 💬 Example Queries

The agent can handle queries such as:

```text
What is the current price of Bitcoin?
```

```text
What is the price of Ethereum?
```

```text
I have 2 BTC, 10 ETH, and 50 SOL. What is my portfolio worth?
```

```text
Compare the prices of Bitcoin and Ethereum.
```

```text
How much is 5 Ethereum worth?
```

## 🔧 Available Tools

| Tool                 | Description                                                        |
| -------------------- | ------------------------------------------------------------------ |
| `getCryptoPrice`     | Gets the current price and 24-hour change of a cryptocurrency      |
| `calculatePortfolio` | Calculates the total USD value of multiple cryptocurrency holdings |

## ⚠️ CoinGecko Cryptocurrency IDs

The CoinGecko `/simple/price` endpoint expects cryptocurrency **IDs**, rather than traditional ticker symbols.

For example:

| Cryptocurrency | CoinGecko ID |
| -------------- | ------------ |
| Bitcoin        | `bitcoin`    |
| Ethereum       | `ethereum`   |
| Solana         | `solana`     |

Therefore, the tool should preferably receive:

```json
{
  "symbol": "bitcoin"
}
```

rather than:

```json
{
  "symbol": "BTC"
}
```

For a production application, a symbol-to-CoinGecko-ID mapping can be added so users can naturally enter `BTC`, `ETH`, `SOL`, etc.

## 🔐 Environment Variables

The following environment variable is required:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

Never commit your `.env` file.

The repository should contain:

```text
.env.example
```

but not:

```text
.env
```

## 📁 Project Structure

```text
crypto-ai-agent/
│
├── src/
│   └── index.ts          # Main application and AI tools
│
├── .env.example         # Environment variable template
├── .gitignore            # Git ignored files
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
└── README.md             # Project documentation
```

## 🧪 Development

Run the project locally:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run the compiled application:

```bash
npm start
```

The exact commands depend on the scripts configured in `package.json`.

## 🔒 Security

Do not expose API keys in source code.

Avoid:

```ts
const apiKey = "YOUR_SECRET_KEY"
```

Use environment variables instead:

```ts
process.env.GOOGLE_GENERATIVE_AI_API_KEY
```

Also make sure `.env` is included in `.gitignore`.

If you accidentally commit a secret, revoke/rotate the key immediately and remove it from the repository history.

## 📌 Limitations

This project is intended as a learning/demo project.

Cryptocurrency prices are retrieved from an external API and may change rapidly.

The portfolio calculation is based on the latest price returned by CoinGecko and does not account for:

* Trading fees
* Network fees
* Taxes
* Slippage
* Exchange-specific prices
* Historical purchase prices
* Profit/loss calculations

## 🚧 Future Improvements

Possible improvements include:

* [ ] Support BTC/ETH/SOL ticker symbols automatically
* [ ] Add more cryptocurrencies
* [ ] Add historical price data
* [ ] Calculate portfolio profit/loss
* [ ] Add percentage allocation per asset
* [ ] Add currency conversion
* [ ] Add a web UI
* [ ] Add streaming AI responses
* [ ] Add persistent portfolio storage
* [ ] Add unit tests
* [ ] Add error handling for CoinGecko rate limits
* [ ] Add caching for cryptocurrency prices
* [ ] Add authentication
* [ ] Deploy the application

## ⚠️ Disclaimer

This project is for educational and informational purposes only.

Cryptocurrency prices are volatile. Nothing provided by this application should be considered financial, investment, trading, or other professional advice.

Always verify financial information independently before making financial decisions.

## 📄 License

This project is available under the MIT License.

You can add an `LICENSE` file containing the standard MIT License text if you choose to distribute the project under MIT.

## ⭐ Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/my-feature
```

3. Commit your changes

```bash
git commit -m "feat: add my feature"
```

4. Push the branch

```bash
git push origin feature/my-feature
```

5. Open a Pull Request

---

Built with TypeScript, Google Gemini, Vercel AI SDK, and CoinGecko.
