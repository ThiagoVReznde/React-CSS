import Label from './Label.jsx';
import LabelTitle from './LabelTitle.jsx';
import Button from './Button.jsx';
import InputText from './InputText.jsx';
import InputPassword from './InputPassword.jsx';
import './styles/Login.css';

function Login() {
  // Interacao inesperada:
  // o negocio acaba se movendo por causa da senha
  // nisso que da centralizar a div com gambiarra
  /*
  const stylesheet = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '2px',
    border: '1px solid black',
    borderRadius: '6px',
    padding: '10px',
    // usando nome de cores pq eh mais facil msm
    backgroundColor: 'lightslategrey',
    boxShadow: '8px 8px 5px black',
  };
  */

  /*
  Estrutura do arquivo
  Login.jsx
  ├── LabelTitle → título principal
  ├── Label + InputText → campo de usuário
  ├── Label + InputPassword → campo de senha
  └── Button → botão de ação
  */

  // nao sei pq quando clica no botao a pagina atualiza e isso me incomoda
  return (
    <div className="login-container">
      <form className="login-form">
        <LabelTitle texto="Login" />

        <div className="form-group">
          <Label texto="Usuário:" />
          <InputText placeholder="user..." />
        </div>

        <div className="form-group">
          <Label texto="Senha:" />
          <InputPassword placeholder="password..." />
        </div>

        <Button valor="Logar" />
      </form>
    </div>
  );
}

export default Login;
