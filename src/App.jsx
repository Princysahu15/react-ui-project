import React from 'react'
import Section1 from './components/Section1/Section1'


const App = () => {
  const users = [
    {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D' ,
      intro:'' , 
      color:'orange',
      tag:'Account Manager'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D' , 
      intro:'' , 
      color:'lightblue',
      tag:'SDE1'
    },
    {
      img:'https://media.istockphoto.com/id/2164732058/photo/mature-business-and-man-with-tablet-outdoor-for-communication-research-and-typing-email-on.webp?a=1&b=1&s=612x612&w=0&k=20&c=TvDlQXszOaxSi6n1U_hHGbVMGqAS_oXVx4JoeCBawm4=' , 
      intro:'' , 
      color:'lightgreen',
      tag:'Data Analytics'
    },
    {
      img:'https://images.unsplash.com/photo-1587614298171-a223667e51c2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D' , 
      intro:'' , 
      color:'violet',
      tag:'Networking'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1672691612717-954cdfaaa8c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDV8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D',
      intro:'',
      color:'lightblue',
      tag:'SDE2'
    },
    {
      img:'https://images.unsplash.com/photo-1780733066319-eeca25328ac5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njd8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D',
      intro:'',
      color:'brown',
      tag:'AIML'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661583687357-f047d7f7b399?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTA1fHx3b3JraW5nJTIwcHJvZmVzc2lvbmFsfGVufDB8fDB8fHww',
      intro:'',
      color:'blue',
      tag:'Senior AIML'
    }
  ]


  return (
    <div>
      <Section1 users={users}/>
      
    </div>
  )
}

export default App
