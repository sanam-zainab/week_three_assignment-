export default function ColorList() {

  const colors = ["red", "orange", "blue", "green", "purple"]

  return (
    <div>
      {colors.map((color, index) => (
        <p key={index} style={{ color: color }}>
          {color.toUpperCase()}
        </p>
      ))}
    </div>
  )
}