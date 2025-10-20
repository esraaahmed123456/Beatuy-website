import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import imge from"../assets/imge/CRE-4545W_CurlWowBundle_standing_1000x.webp"

export default function Cards() {
  return (
    <div>
      <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={imge} />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
    </div>
  )
}
