import BestSellCourse from './bestSellingCourse/BestSellCourse.jsx'
import Category from './category/Category.jsx'
import FeaturedCourse from './featuredCourses/FeaturedCourse.jsx'
import Header from './header/Header.jsx'
import FirstNav from './navigation/FirstNavbar/FirstNav.jsx'
import Navigation from './navigation/Navigation.jsx'
import ResentlyCourses from './recentlyCourses/ResentlyCourses.jsx'

function RenderComponent() {
  return (
    <div className='render-components'>
      <Navigation />
      <FirstNav />
      <Header />
      <Category />
      <BestSellCourse />
      <FeaturedCourse />
      <ResentlyCourses />
    </div>
  )
}

export default RenderComponent