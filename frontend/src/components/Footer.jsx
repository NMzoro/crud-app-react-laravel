import React from 'react'

function Footer() {
  return (
    <>
    <div className="card text-center mt-5">
  <div className="card-footer text-muted">
    &copy;  {new Date().getFullYear()}
  </div>
</div>
    </>
  )
}

export default Footer