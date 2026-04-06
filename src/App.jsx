import React from 'react'
import Card from './components/card.jsx'

const App=()=>{
  const jobs = [
  {
    company: "Amazon",
    role: "Senior UI/UX Designer",
    type: "Part Time",
    level: "Senior Level",
    salary: "$120/hr",
    location: "New York",
    posted: "5 days ago",
    img: "https://thumbs.dreamstime.com/b/icons-sample-psost-setting-428651108.jpg"
  },
  {
    company: "Google",
    role: "UI/UX Designer",
    type: "Full Time",
    level: "Mid Level",
    salary: "$100/hr",
    location: "San Francisco",
    posted: "2 days ago",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
  },
  {
    company: "Microsoft",
    role: "Junior Designer",
    type: "Internship",
    level: "Entry Level",
    salary: "$60/hr",
    location: "Seattle",
    posted: "1 day ago",
    img: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
  }
];
  return(
    <>
    <div className='parent'>
      {jobs.map(function(job, index){
        console.log(index);
        return <div key = {index}>
         <Card logo={job.img} company={job.company} role={job.role} time={job.type} level={job.level} salary={job.salary} location={job.location} posted={job.posted}/>;
        </div>
      })}
    </div>
    </>
  )
}
export default App;