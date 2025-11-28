import './styles/LabelTitle.css';
import React, { useState } from 'react';

export default function LabelTitle({ texto }) {
  const [valor, setValor] = useState(texto);

  // mesma coisa que Label.jsx

  return <label className="labelTitle">{valor}</label>;
}
