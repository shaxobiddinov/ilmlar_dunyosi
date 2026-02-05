import React from 'react'
import "./Footer.scss"
import FooterApi from './Footer'

function Footer() {
  return (
    <div className="footer">
      {FooterApi.map((FooterApi) =>
        FooterApi.CallToAction?.map((CallToAction) => (
          <div className="footer-box" key={CallToAction.id}>

            <div className="footer-call-action">
              <div className="footer-call-title-btn">
                <h1>{CallToAction.title}</h1>
                <div className="footer-call-btn">
                  {CallToAction.CallToAction.map((CallToAction) =>
                    <button key={CallToAction.id}>
                      {CallToAction.BtnText}
                    </button>
                  )}
                </div>
              </div>

              <div className="footer-funfact">
                {CallToAction.CallFunFact.map((CallFunFact) =>
                  <div className="footer-funfact-api" key={CallFunFact.id}>
                    <p>{CallFunFact.Count}</p>
                    <p>{CallFunFact.CourseText}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="footer-border"></div>

            {CallToAction.Footer.map((Footer) =>
              <div className="footer-items" key={Footer.id}>

                {Footer.Edugared.map((Edugared) =>
                  <div className="footer-items-edugared" key={Edugared.id}>
                    <div className="footer-items-edugared-logo">
                      <img src={Edugared.edugaredLogo} alt="" />
                      <h1>{Edugared.edugaredText}</h1>
                    </div>
                    <div className="footer-items-edugared-des">
                      <p>{Edugared.edugaredAllquam}</p>
                    </div>
                    <div className="footer-items-edugared-hover-btn">
                      {Edugared.SocialMedia.map((SocialMedia) =>
                        <button key={SocialMedia.id}>
                          <img src={SocialMedia.icon} alt="" />
                        </button>
                      )}
                    </div>
                  </div>
                )}


                <div className="footer-items-category">
                  {Footer.FooterApiText.map((FooterApiText) =>
                    <div className="footer-items-category-api" key={FooterApiText.id}>
                      <p className='footer-items-cate-p'>{FooterApiText.title}</p>
                      <div className="footer-items-category-text">
                        {FooterApiText.Text.map((Text) =>
                          <p key={Text.id}>{Text.text}</p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="footer-items-download">
                  {Footer.FooterDownload.map((FooterDownload) =>
                    <div className="footer-items-download-card" key={FooterDownload.id}>
                      <p className='footer-items-download-p'>{FooterDownload.title}</p>
                      {FooterDownload.Apple.map((Apple) =>
                        <div className="footer-items-download-api-card" key={Apple.id}>
                          <img src={Apple.icon} alt="" />
                          <div className="footer-items-download-api-text">
                            <p>{Apple.Titletext}</p>
                            <p>{Apple.DownloadText}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>
        ))
      )}
    </div>
  )
}

export default Footer
