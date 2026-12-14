import './skeleton.css'

function Skeletoneffecect({
  width = '100%',
  height = '20px',
  radius = '8px',
  circle = false,
  count = 1,
  gap = '10px',
  loading = true,
  className = '',
  style = {},
  children,
}) {
  if (!loading && children !== undefined) {
    return children
  }

  const itemStyle = {
    width,
    height,
    borderRadius: circle ? '50%' : radius,
    ...style,
  }

  if (count <= 1) {
    return (
      <div
        aria-hidden="true"
        className={`skeleton ${className}`.trim()}
        style={itemStyle}
      />
    )
  }

  return (
    <div aria-hidden="true" className="skeleton-group" style={{ gap }}>
      {Array.from({ length: count }, (_, index) => {
        const isLastLine = index === count - 1 && width === '100%'
        return (
          <div
            key={index}
            className={`skeleton ${className}`.trim()}
            style={{
              ...itemStyle,
              width: isLastLine ? '75%' : width,
            }}
          />
        )
      })}
    </div>
  )
}

export default Skeletoneffecect