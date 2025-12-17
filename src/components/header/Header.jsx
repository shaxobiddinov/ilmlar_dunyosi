import React from 'react'
import "./Header.scss"
import HeaderAPi from './Header'

function Header() {
    return (
        <div className='header'>
            {HeaderAPi.map((headerAPi) =>
                <div className="header-box">
                    {headerAPi.HeaderApiText.map((textItem) =>
                        <div className="header-text" key={textItem.id}>
                            <h1>{textItem.text}</h1>
                            <p>{textItem.desc}</p>
                            <button>{textItem.btn}</button>
                        </div>
                    )}
                    {headerAPi.HeaderApiImg.map((imgItem) =>
                        <div className="header-img" key={imgItem.id}>
                            <img src={imgItem.img} alt="" />
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default Header