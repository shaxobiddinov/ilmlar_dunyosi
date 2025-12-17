import React from 'react'
import "./BestSellCourse.scss"
import BestSellCourseApi from './BestSellCourse'


function BestSellCourse() {


    return (
        <div className='best-sell-course'>
            {BestSellCourseApi.map((bestSellCourseItems) =>
                <div className="best-sell-course-box">
                    <div className="best-sell-course-text">
                        {bestSellCourseItems.BestSellCourseText.map((bestSellCourseTextItems) =>
                            <h1 key={bestSellCourseTextItems.id}>{bestSellCourseTextItems.text}</h1>
                        )}
                    </div>
                    <div className="best-sell-course-card-box">
                        {bestSellCourseItems.BestSellCourseCard.map((bestSellCourseCardItems) =>
                            <div className="best-sell-course-card" key={bestSellCourseCardItems.id}>
                                <div className="best-sell-course-img">
                                    <img src={bestSellCourseCardItems.courseImg} alt="" />
                                </div>
                                <div className="best-sell-course-text-all-box">

                                    <div className="best-sell-course-text">
                                        <div className="best-sell-course-text-box">
                                            <div className="best-sell-course-api-text">
                                                <p style={{ backgroundColor: bestSellCourseCardItems.courseTextRgbColor }}>{bestSellCourseCardItems.courseTextRgb}</p>
                                                <p>{bestSellCourseCardItems.courseTextPrice}</p>
                                            </div>
                                        </div>
                                        <div className="best-sell-course-description">
                                            <p>{bestSellCourseCardItems.courseDescription}</p>
                                        </div>
                                    </div>
                                    <div className="best-sell-course-border">

                                    </div>
                                    <div className="best-sell-course-rate-box">
                                        <div className="best-sell-course-start">
                                            <img src={bestSellCourseCardItems.courseRating} alt="" />
                                            <p>{bestSellCourseCardItems.courseRatingCount}</p>
                                        </div>
                                        <div className="best-sell-course-count">
                                            <p>{bestSellCourseCardItems.courseStudentCount}</p>
                                            <p>{bestSellCourseCardItems.courserStudentText}</p>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default BestSellCourse