export const formatCurrency = (value) => {
  if (Array.isArray(value)) {
    value = value[0];
  }

  const numericValue = Number(value);

  if (!numericValue || isNaN(numericValue)) {
    return "R$ 0,00";
  }

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(numericValue);
};

export const formatDate = (date) => {
  const dataObj = date instanceof Date ? date : new Date(date);

  return new Intl.DateTimeFormat("pt-BR").format(dataObj);
};