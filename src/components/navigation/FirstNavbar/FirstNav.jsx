import React from 'react'
import "./FirstNav.scss"
import FirstNavApi from './FirstNav.js'

function FirstNav() {
  return (
    <div className="first-navbar">
      {FirstNavApi.map((firstNavApi) =>
        <div className="first-navbar-box" key={firstNavApi.id}>
          {firstNavApi.logo.map((logo) =>
            <div className="first-navbar-icon" key={logo.id}>
              <img src={logo.img} alt={logo.alt} />
              <p>{logo.logoText}</p>
            </div>
          )}
          <div className="first-navbar-input">
            {firstNavApi.logoInput.map((LogoInput) =>
              <div className="first-navbar-api-input" key={LogoInput.id}>
                {/* <input type="text" placeholder={LogoInput.text} /> */}
                {/* <img src={LogoInput.icon} alt="" /> */}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default FirstNav