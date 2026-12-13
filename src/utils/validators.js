export const validateUser = (form, users, editingId = null) => {
  const errors = {};

  if (!form.name.trim()) errors.name = "Name is required";
  else if (form.name.trim().length < 3)
    errors.name = "Name must be at least 3 characters";

  if (!form.email.trim()) errors.email = "Email is required";
  else if (!/^\S+@\S+\.\S+$/.test(form.email))
    errors.email = "Enter a valid email";
  else if (
    users.some(
      (u) =>
        u.email.toLowerCase() === form.email.toLowerCase() &&
        u.id !== editingId
    )
  )
    errors.email = "This email already exists";

  if (!/^\d{10}$/.test(form.phone))
    errors.phone = "Phone must be exactly 10 digits";

  if (!form.role) errors.role = "Select a role";

  return errors;
};

export const validateProduct = (form) => {
  const errors = {};

  if (!form.name.trim()) errors.name = "Product name is required";
  if (!form.category) errors.category = "Select a category";
  if (form.price === "" || Number(form.price) <= 0)
    errors.price = "Price must be greater than 0";
  if (
    form.stock === "" ||
    Number(form.stock) < 0 ||
    !Number.isInteger(Number(form.stock))
  )
    errors.stock = "Stock must be a whole number (0 or more)";

  return errors;
};