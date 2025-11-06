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

    try {
        console.log(`Fetching info for ${USERNAME}...`);

        // pass the username into our get function
        const userInfo = await getPlayerInfo(USERNAME);

        console.log("\n--- Got User Info! ---");

        const userInfoString = JSON.stringify(userInfo, null, 2);
        console.log(userInfoString);

        // console.log(`ID: ${userInfo.id}`);
        // console.log(`Username: ${userInfo.username}`);

        // const joinedDate = new Date(userInfo.createdAt);
        // console.log(`Joined: ${joinedDate.toLocaleDateString()}`);

        // if (userInfo.online !== undefined) {
        //     console.log(`Currently Online: ${userInfo.online ? "Yes" : "No"}`);
        // }
    } catch (error) {
        console.error("Something went wrong:", error);
    }
}

main();
