export const NameList = () => {
  const names = ["diana", "clark", "liana", "bruce", "barry"];
  const nameShow = names.map((item, index) => <h2 key={index}>{item}</h2>);
  
  return <div>{nameShow}</div>;
}