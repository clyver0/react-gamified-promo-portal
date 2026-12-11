import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { BiSolidStar } from "react-icons/bi";
import { useState } from "react";

export const ProductsLi = ({
  spanA,
  spanB,
  spanC,
  className = "",
  spanClassName = "",
}) => {
  return (
    <li className={` products-li ${className}`}>
      {spanA && (
        <span
          className={` products-li-span  flex products-li-span-a ${spanClassName}  `}
        >
          {spanA}
        </span>
      )}
      {spanB && (
        <span
          className={`products-li-span  products-li-span-b ${spanClassName}`}
        >
          {spanB}
        </span>
      )}
      {spanC && (
        <span
          className={`products-li-span products-li-span-c ${spanClassName}`}
        >
          {spanC}
        </span>
      )}
    </li>
  );
};
