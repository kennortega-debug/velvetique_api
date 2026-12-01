import RegisterHeader from "../molecules/RegisterHeader";
import RegisterForm from "../molecules/RegisterForm";

const RegisterSection = (props) => {
  return (
    <div className="register">
      <RegisterHeader />

      <RegisterForm {...props} />
    </div>
  );
};

export default RegisterSection;
