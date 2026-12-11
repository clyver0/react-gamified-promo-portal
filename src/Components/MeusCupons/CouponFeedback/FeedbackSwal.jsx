import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import { AiFillStar } from "react-icons/ai";
import { Button } from "../../Button";

export const showFeedbackSwal = (onClick) => {
  const MySwal = withReactContent(Swal);

  MySwal.fire({
    showConfirmButton: false,
    showCloseButton: true,
    background: "transparent",
    backdrop: "transparent",
    customClass: {
      popup: "meus-cupons-feedback-popup",
      closeButton: "meus-cupons-feedback-close",
    },

    html: (
      <a
        href="https://github.com/clyver0/"
        target="_blank"
        rel="noreferrer"
        className="meus-cupons-feedback-a"
        onClick={onClick}
      >
        <div className="meus-cupons-feedback-stars">
          <AiFillStar className="meus-cupons-feedback-star" />
          <AiFillStar className="meus-cupons-feedback-star-middle" />
          <AiFillStar className="meus-cupons-feedback-star" />
        </div>

        <h3 className="meus-cupons-feedback-h3">
          Avalie sua experiência na promoção!
        </h3>

        <p>
          Seu feedback ajuda a melhorar a experiência.{" "}
          <strong>Dura menos de 2 minutos!</strong>
        </p>

        <Button fill="outline">AVALIAR</Button>
      </a>
    ),
  });
};
