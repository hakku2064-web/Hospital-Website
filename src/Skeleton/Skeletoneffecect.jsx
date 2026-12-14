import React from 'react'

function Skeletoneffecect({
    width="100%",
    height="20px",
    radius="8px",
    circle="false",
    className="",
}) {
  return (
    <div className={`skeleton $(className)`}
    style={{
        width,
        height,
        borderRadius:circle ?"50%":radius
    }} />

  
  )
}

export default Skeletoneffecect