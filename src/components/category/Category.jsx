import React, { useState } from 'react'
import "./Category.scss"
import CategoryApi from './Category'
function Category() {
    const [category, setCategory] = useState(null)
    return (
        <div className='category'>
            {CategoryApi.map((categoryItems) =>
                <div className="cateogry-box">
                    <div className="category-text">
                        {categoryItems.categoryApiText.map((textItem) =>
                            <h1 key={textItem.id}>{textItem.text}</h1>
                        )}
                    </div>
                    <div className="category-cards-box" >
                        {categoryItems.categoryApiCards.map((cardItems) =>
                            <div className={category === cardItems.id ? "category-active" : "category-cards"}
                                onClick={() => setCategory(cardItems.id)}
                                style={{ backgroundColor: cardItems.cardColor }}
                                key={cardItems.id}
                            >
                                <img src={cardItems.img} alt="" />
                                <div>
                                    <h3>{cardItems.textLabel}</h3>
                                    <p>{cardItems.textCourse}</p>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="browse-all-box">
                        {categoryItems.browseAll.map((browserItems) =>
                            <div className="browse-all-box" key={browserItems.id}>
                                <p>{browserItems.text}</p>
                                <button>{browserItems.route} <img src={browserItems.browseIcon} alt="" /></button>
                            </div>
                        )}
                    </div>
                </div>
            )}
            {/* matematika qo'shilmedi  */}
        </div>
    )
}

export default Category