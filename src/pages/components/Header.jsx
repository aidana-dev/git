
const Header = () => {
  
  async function postNewUser() {
    try {
      await fetch("https://45272ac49a1da6da.mokky.dev/aib", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({state}),
      });
    } catch (error) {
      console.log(error);
    }
  }

  return <div>Header</div>;
};

export default Header;
