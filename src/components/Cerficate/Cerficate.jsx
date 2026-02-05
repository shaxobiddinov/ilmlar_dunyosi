import React from 'react'
import "./Cerficate.scss"
import cerficate from './Cerficate'

function Cerficate() {
    return (
        <div className="cerficate">
            {cerficate.map((cerficate) =>
                <React.Fragment key={cerficate.id}>
                    <h1 >{cerficate.title}</h1>
                    <div className="cerifcate-box" key={cerficate.id}>
                        {cerficate.Card.map((Card) =>
                            <div className="cerifcate-card" key={Card.id}>
                                <img src={Card.img} alt="" />
                            </div>
                        )}
                    </div>
                </React.Fragment>

            )}
        </div>
    )
}

export default Cerficate