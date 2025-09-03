const fetch = (...args) =>
    import('node-fetch').then(({ default: fetch }) => fetch(...args));

const CLIENT_ID = process.env.GITHUB_CLIENT_ID;
const CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET;

const getAccessToken = async (req, res) => {
    const params = "?client_id=" + CLIENT_ID + "&client_secret=" + CLIENT_SECRET + "&code=" + req.query.code;
    console.log(params);
    const response = await fetch("https://github.com/login/oauth/access_token" + params, {
        method: "POST",
        headers: {
            "Accept": "application/json",
        }
    })
    const data = await response.json();
    console.log(data)
    if (data.error) {
        res.status(400);
        return res.json({ error: data.error, error_description: data.error_description });
    }
    else if (data.access_token) {
        res.status(200);
        return res.json(data);
    }
}

const getUserDetails = async (req, res) => {
    req.get("Authorization");
    console.log(req.get("Authorization"));
    const response = await fetch("https://api.github.com/user", {
        method: "GET",
        headers: {
            "Authorization": req.get("Authorization")
        }
    })
    if (response.status === 200) {
        const data = await response.json();
        console.log(data);
        return res.json(data);
    }
    else {
        res.status(400);
        return res.json({ error: "Invalid token" });
    }
}

module.exports = {
    getAccessToken,
    getUserDetails
}