import React from 'react'
import Card from './componants/Card'


const App = () => {

const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Software Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    payPerHour: 85,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    payPerHour: 50,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta (Facebook)",
    datePosted: "1 day ago",
    post: "React Native Developer",
    tag1: "Part-Time",
    tag2: "Mid Level",
    payPerHour: 45,
    location: "Gurugram, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Cloud Engineer (Azure)",
    tag1: "Full-Time",
    tag2: "Senior Level",
    payPerHour: 90,
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    payPerHour: 60,
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "6 days ago",
    post: "Backend Developer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    payPerHour: 70,
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    datePosted: "5 days ago",
    post: "AI Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    payPerHour: 95,
    location: "Austin, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    datePosted: "1 day ago",
    post: "Machine Learning Intern",
    tag1: "Part-Time",
    tag2: "Internship",
    payPerHour: 30,
    location: "Santa Clara, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/adobeinc.com",
    companyName: "Adobe",
    datePosted: "7 days ago",
    post: "UI/UX Designer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    payPerHour: 40,
    location: "San Jose, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/openai.com",
    companyName: "OpenAI",
    datePosted: "2 days ago",
    post: "Prompt Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    payPerHour: 100,
    location: "San Francisco, USA"
  }
];



  return (
    <div className='parent'>
      {jobOpenings.map(function(data, idx){
        return <div key={idx}>
          <Card logo={data.brandLogo} companyName= {data.companyName} datePosted={data.datePosted}
         post={data.post} tag1={data.tag1} tag2={data.tag2} pay={data.payPerHour}
         location={data.location}
        />
        </div>
      })}
    </div>
  )
}

export default App
