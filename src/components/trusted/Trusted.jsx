import React from 'react'
import "./Trusted.scss"
import TrustedApi from './Trusted'
function Trusted() {
  return (
    <div className="trusted">
      {TrustedApi.map((TrustedApi) =>
        <div className="trusted-box" key={TrustedApi.id}>
          {TrustedApi.TrustedText.map((TrustedText) =>
            <div className="trusted-title" key={TrustedText.id}>
              <h1>{TrustedText.title}</h1>
              <p>{TrustedText.nullamText}</p>
            </div>
          )}

          <div className="trusted-card-box">
            {TrustedApi.TurstedCard.map((TurstedCard) =>
              <div className="trusted-card" key={TurstedCard.id} >
                <img src={TurstedCard.trustedImg} alt="" />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Trusted