import Alert from 'react-bootstrap/Alert';

const Banner = ({event}) => {
  return (
    <Alert variant="success">
      <Alert.Heading>Event for {event.owner}</Alert.Heading>
      <p>
        {event.description}
      </p>
      <hr />
      <p className="mb-0">
       {event.location}
      </p>
    </Alert>
  );
}

export default Banner