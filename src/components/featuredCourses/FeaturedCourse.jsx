import React from 'react'
import "./FeaturedCourse.scss"
import FeatureCourseApi from './FeaturedCourse.js'

function FeaturedCourse() {
  return (
    <div className="featured-course">
      {FeatureCourseApi.map((featuredCourseApi) =>
        <div className="featured-course-box" key={featuredCourseApi.id}>
          {featuredCourseApi.FeatureCourseText.map((featuredCourseText) =>
            <div className="featured-course-text" key={featuredCourseText.id}>
              <h1>{featuredCourseText.text}</h1>
              <p>{featuredCourseText.textVestibulum}</p>
            </div>
          )}
          <div className="featured-course-card-box">
            {featuredCourseApi.FeatureCourseCard.map((featuredCourseCard) =>
              <div className="featured-course-card">
                <div className="featured-course-card-img">
                  <img src={featuredCourseCard.img} alt="" />
                </div>
                <div className="featured-course-card-text">
                  <div className="featured-course-badge-text">
                    <div className="featured-course-badge"style={{backgroundColor: featuredCourseCard.categoryBadgeColor}}>
                      <p>{featuredCourseCard.categoryBadgeText}</p>
                    </div>
                    <div className="featured-course-badge-price">
                      <p>{featuredCourseCard.categoryActivePrice}</p>
                      <p>{featuredCourseCard.categoryDefaultPrice}</p>
                    </div>
                  </div>
                  <div className="featured-course-complate-text">
                    <p>{featuredCourseCard.categoryComplateText}</p>
                  </div>
                  <div className="featured-course-insturctor">
                    <div className="featured-course-instructor-item-icon">
                      <img src={featuredCourseCard.categoryAvatar} alt="" />
                      <p>{featuredCourseCard.categoryAvatarName}</p>
                    </div>

                    <div className="featured-course-instructor-rating">
                      <img src={featuredCourseCard.categoryRatingIcon} alt="" />
                      <p>{featuredCourseCard.categoryRating}</p>
                    </div>
                  </div>
                  <div className="featured-course-border-first"></div>
                  <div className="featured-course-funfact">
                    {featuredCourseCard.categoryFunfact.map((categoryFunfact) =>
                      <div className="featured-course-funfact-students">
                        <img src={categoryFunfact.categoryIconAvatar} alt="" />
                        <p>{categoryFunfact.categoryCount}</p>
                        <p>{categoryFunfact.categoryStudent}</p>
                      </div>
                    )}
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

export default FeaturedCourse