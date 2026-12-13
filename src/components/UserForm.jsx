import { useState } from "react";
import Input from "./ui/Input";
import Button from "./ui/Button";
import { useData } from "../context/DataContext";
import { validateUser } from "../utils/validators";
import { USER_ROLES } from "../data/mockData";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  role: "",
  status: "Active",
};

export default function UserForm({ editingUser, onSubmit, onCancel }) {
  const { users } = useData();
  const [form, setForm] = useState(editingUser ?? emptyForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // clear the error of the field being edited
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handlePhoneChange = (e) => {
    // allow digits only
    const digits = e.target.value.replace(/\D/g, "");
    handleChange({ target: { name: "phone", value: digits } });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateUser(form, users, editingUser?.id ?? null);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return; // block submit
    }
    onSubmit({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Input
        label="Full name"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="e.g. Aarav Sharma"
        error={errors.name}
      />
      <Input
        label="Email"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="name@example.com"
        error={errors.email}
      />
      <Input
        label="Phone"
        name="phone"
        value={form.phone}
        onChange={handlePhoneChange}
        placeholder="10 digit number"
        maxLength={10}
        inputMode="numeric"
        error={errors.phone}
      />
      <Input
        label="Role"
        as="select"
        name="role"
        value={form.role}
        onChange={handleChange}
        error={errors.role}
      >
        <option value="">Select role</option>
        {USER_ROLES.map((r) => (
          <option key={r} value={r}>
            {r}
          </option>
        ))}
      </Input>
      <Input
        label="Status"
        as="select"
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </Input>

      <div className="mt-2 flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {editingUser ? "Save changes" : "Add user"}
        </Button>
      </div>
    </form>
  );
}