import React, { Component } from 'react'
import CourseCard from './CourseCard';

export default class App extends Component {
  constructor() {
    super();
    this.state={ 
      courses:[

      {name:"Data Sturcture and Algorithms",duration:"40hrs",price:"Rs.100",img:"/1.jpg"},
      {name:"Java Programmig",duration:"30hrs",price:"Rs.80",img:"/3.jpg"},
      {name:"React Js",duration:"50hrs",price:"Rs.150",img:"/2.png"},
      {name:"Machine Learning",duration:"40hrs",price:"Rs.200",img:"/4.jpg"},
    ]
  };
}
  render() {
    const {courses} = this.state;
    return (
     
        <div className='app'>
          <div className='header'>Course Catalog-2500032605-Sanskriti Gupta </div>
          <div className='section'>
            {courses.map((course, index) => (
              <CourseCard key = {index} data = {course} />

            ))}
          </div>
          <div className='footer'>Copyright@2026.All rights reserved-Sanskriti Gupta-KL University
        </div>
      </div>
    );
  }
}
