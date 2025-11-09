# Lichess API TypeScript Example

This is a simple TypeScript project that demonstrates how to interact with the Lichess API.

## Setup

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Create a `.env` file:**
    Copy the `.env.example` file to `.env` and add your Lichess API token and username.
    ```bash
    cp .env.example .env
    ```

    Your `.env` file should look like this:
    ```
    LICHESS_API_KEY=your_lichess_api_key
    USERNAME=your_lichess_username
    ```

## Usage

To run the script, use the following command:

```bash
npx ts-node index.ts
```

The script will fetch your Lichess user information and print it to the console.
