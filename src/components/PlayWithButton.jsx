import { useState } from "react";
import Alert from "./Alert";
import Button from "./Button";

const PlayWithButton = () => {
  const [alertVisible, setAlertVisible] = useState(false);

  return (
    <div>
      {alertVisible && (
        <Alert color="warning" onClose={() => setAlertVisible(false)}>
          You Clicked The Button
        </Alert>
      )}

      <Button handleClick={() => setAlertVisible(true)} color="info">
        click me
      </Button>
    </div>
  );
};

export default PlayWithButton;