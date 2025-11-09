import * as dotenv from "dotenv";
dotenv.config({ quiet: true }); // loads the .env file without the advertising!

const API_TOKEN = process.env.LICHESS_API_KEY;
const USERNAME = process.env.USERNAME;

// interface for LichessUser
interface LichessUser {
    id: string;
    username: string;
    createdAt: number; // epoch timestamp
    online?: boolean; // the '?' means this field may not be there
    perfs?: any;
    profile?: any;
    seenAt?: number;
    playTime?: any;
    url?: string;
    count?: any;
    followable?: boolean;
    following?: boolean;
    blocking?: boolean;
}

/**
 * Higher order function to measure the time an API call takes and
 * prints to debug by default.
 **/
function withTiming<A extends any[], R>(fn: (...args:A) => Promise<R>): (...args: A) => Promise<R> {
    const isDebug = process.env.DEBUG === 'true';

    // returns the new async function
    return async (...args) => {
        if (isDebug) {
            return await fn(...args);
        }

        const timerLabel = `[Timer] ${fn.name}`;
        console.time(timerLabel);

        try {
            // now we 'await' the original function's task
            const result = await fn(...args);
            return result;
        } finally {
            console.timeEnd(timerLabel)
        }
    };
}

async function getPlayerInfo(username: string) {
    // get the token from the .env file
    if (!API_TOKEN) {
        throw new Error("LICHESS_API_KEY is not set in .env");
    }

    const response = await fetch(`https://lichess.org/api/user/${username}`, {
        headers: {
            Authorization: `Bearer ${API_TOKEN}`,
            Accept: "application/json",
        },
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch user: ${response.statusText}`);
    }

    const user: LichessUser = await response.json();
    return user;
}

// run the code
async function main() {
    if (!USERNAME) {
        throw new Error("USERNAME is not set in .env");
    }

    const timedPlayerInfo = withTiming(getPlayerInfo)

    try {
        console.log(`Fetching info for ${USERNAME}...`);

        // pass the username into our get function
        const userInfo = await timedPlayerInfo(USERNAME);

        console.log("\n--- Got User Info! ---");

        const userInfoString = JSON.stringify(userInfo, null, 2);
        console.log(userInfoString);
    } catch (error) {
        console.error("Something went wrong:", error);
    }
}

main();
