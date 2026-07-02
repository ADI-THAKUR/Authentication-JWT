import Navbar from "../components/Navbar";

function Dashboard() {

    return (

        <div>

            <Navbar />

            <div
                style={{
                    width: "700px",
                    margin: "100px auto",
                    textAlign: "center",
                    background: "#ffffff",
                    padding: "40px",
                    borderRadius: "10px",
                    boxShadow: "0 0 10px rgba(0,0,0,0.2)"
                }}
            >

                <h1>Dashboard</h1>

                <h3>
                    Welcome to JWT Authentication Project
                </h3>

                <p>
                    Access Token is valid for 1 minute.
                </p>

                <p>
                    Refresh Token is valid for 7 Days.
                </p>

                <p>
                    When Access Token expires,
                    Axios Interceptor automatically
                    calls the Refresh Token API.
                </p>

            </div>

        </div>

    );

}

export default Dashboard;
