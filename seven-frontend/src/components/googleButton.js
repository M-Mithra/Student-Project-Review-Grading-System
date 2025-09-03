import * as React from "react";

export default function GoogleButton() {
    return (
        <Box
            style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
            }}
        >
            <Button
                variant="contained"
                style={{
                    width: "16rem",
                    borderRadius: "1rem",
                    color: "#666666",
                    backgroundColor: "#fff",
                    border: "1px solid #53b3e2",
                    height: "3rem",
                    marginTop: "1rem",
                }}
                onClick={() => googleLogin()}
            >
                <Box
                    style={{
                        display: "inline-flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: "100%",
                    }}
                >
                    <img
                        src="https://img.icons8.com/color/48/000000/google-logo.png"
                        alt="google"
                        style={{ width: "1.5rem" }}
                    />
                    <Typography
                        style={{
                            fontSize: "1rem",
                            marginLeft: "0.5rem",
                            textTransform: "None"
                        }}
                    >Continue with Google
                    </Typography>
                </Box>
            </Button>
        </Box>
    )
}