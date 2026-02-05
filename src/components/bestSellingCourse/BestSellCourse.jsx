import React from 'react'
import "./BestSellCourse.scss"
import BestSellCourseApi from './BestSellCourse'

function BestSellCourse() {
    return (
        <div className='best-sell-course'>
            {BestSellCourseApi.map((bestSellCourseItems) => (
                <div className="best-sell-course-box" key={bestSellCourseItems.id}>

                    <div className="best-sell-course-text">
                        {bestSellCourseItems.BestSellCourseText.map((textItem) => (
                            <h1 key={textItem.id}>{textItem.text}</h1>
                        ))}
                    </div>

                    <div className="best-sell-course-card-box">
                        {bestSellCourseItems.BestSellCourseCard.map((item) => (
                            <div
                                key={item.id}
                            >
                                {/* CARD CONTENT */}
                                <div className="best-sell-course-card">

                                    <div className="best-sell-course-img">
                                        <img src={item.courseImg} alt="" />
                                    </div>

                                    <div className="best-sell-course-text-all-box">
                                        <div className="best-sell-course-text">
                                            <div className="best-sell-course-api-text">
                                                <p style={{ backgroundColor: item.courseTextRgbColor }}>
                                                    {item.courseTextRgb}
                                                </p>
                                                <p>{item.courseTextPrice}</p>
                                            </div>
                                            <div className="best-sell-course-description">
                                                <p>{item.courseDescription}</p>
                                            </div>

                                        </div>

                                        <div className="best-sell-course-rate-box">
                                            <div className="best-sell-course-rate-img">
                                                <img src={item.courseRating} alt="" />
                                                <p>{item.courseRatingCount}</p>
                                            </div>
                                            <div className="best-sell-course-rate-p">
                                                <p>{item.courseStudentCount}</p>
                                                <p>{item.courserStudentText}</p>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            ))}
        </div>
    )
}


export default BestSellCourse
