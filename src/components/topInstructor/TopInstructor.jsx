import React from 'react'
import "./TopInstructor.scss"
import topInstructorApi from './TopInstructor'
import { Link } from 'react-router-dom'
function TopInstructor() {
  return (
    <div className="top-instructor">
      {topInstructorApi.map((topInstructor) =>
        <div className="top-instructor-box" key={topInstructor.id}>
          <div className="top-instructor-title">
            {topInstructor.topInstructorTitle.map((topInstructorTitle) =>
              <h1 key={topInstructorTitle.id}>{topInstructorTitle.title}</h1>
            )}
          </div>
          <div className="top-instructor-card-box">
            {topInstructor.topInsturctorCard.map((topInsturctorCard) =>
              <div className="top-instructor-card" key={topInsturctorCard.id}>
                <img src={topInsturctorCard.img} alt="" className="top-instructor-card-img" />
                <div className="top-instructor-card-items">
                  <div className="top-instructor-card-name">
                    <p>{topInsturctorCard.name}</p>
                    <p>{topInsturctorCard.info}</p>
                  </div>
                  <div className="top-instructor-card-border"></div>
                  <div className="top-instructor-card-rating">
                    <div className="top-instructor-card-rate-icon">
                      <img src={topInsturctorCard.rateIcon} alt="" />
                      <p>{topInsturctorCard.ratingText}</p>
                    </div>
                    <div className="top-instructor-card-rate-count">
                      <p>{topInsturctorCard.sutdentCount}</p>
                      <p>{topInsturctorCard.studentText}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          {topInstructor.topInstructorBrowse.map((topInstructorBrowse) =>
            <div className="top-instructor-top-text" key={topInstructorBrowse.id}>
              <p>{topInstructorBrowse.text}</p>
              <p>
                {topInstructorBrowse.browser}
                <img src={topInstructorBrowse.browseIcon} alt="" />
                
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default TopInstructor