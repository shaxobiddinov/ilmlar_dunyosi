import { useState } from "react";
import NavigationApi from "./Navigation.js"
import "./Navigation.scss"

function Navigation() {

    const [navActive, setNavActive] = useState(false); 
    return (
        <div className="navigation">
            {NavigationApi.map((nav) =>
                <div className="navigation-box">
                    <ul>
                        {nav.NavText.map((navText) =>
                            <li 
                            className={navActive === navText.id ? "navActive" : ""}
                            onClick={() => setNavActive(navText.id)}
                            >{navText.text}</li>
                        )}
                    </ul>
                </div>
            )}
        </div>
    )
}

export default Navigation