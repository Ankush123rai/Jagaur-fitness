import Logo from "../logo/Logo";

function Title() {
  return (
    <div className="space-y-4">
     <div className="flex gap-2 items-center">
        <Logo size="w-20 rounded-full"/>
        <span className="font-display text-xl gradient-text hidden sm:block">
              JAGUAR FITNESS
            </span>
        </div>
      <p className="text-sm font-medium text-gray-300">
        Take your health and body to the next level with our comprehensive
        program designed to help you reach your fitness goals.
      </p>
    </div>
  );
}

export default Title;
