import { useBoolean } from "./useBoolean";

export default function Component() {
  const { state, setTrue, setFalse } = useBoolean();

  return (
    <div>
      <p>{state ? "enabled" : "disabled"}</p>
      <button onClick={setTrue}>Enable</button>
      <button onClick={setFalse}>Disable</button>
    </div>
  );
}
