import Bottom from "./Bottom";
import "./index.css";
import Top from "./Top";

function Footer({ onOpenGuide }) {
  return (
    <footer>
      <Top onOpenGuide={onOpenGuide} />
      <Bottom />
    </footer>
  );
}

export default Footer;
