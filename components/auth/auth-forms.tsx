"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Button, Input } from "@/components/ui";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

type SignInState = {
  email: string;
  password: string;
};

export function SignInForm() {
  const router = useRouter();
  const [form, setForm] = useState<SignInState>({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onChange = (field: keyof SignInState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const email = form.email.trim();
    const password = form.password;

    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const payload = (await response.json()) as {
        error?: string;
        user?: unknown;
      };

      if (!response.ok) {
        throw new Error(payload.error ?? "Invalid email or password.");
      }

      // Determine redirect destination based on user roles
      const user = payload.user as { roles?: string[] } | undefined;
      const userRoles = user?.roles ?? [];

      if (userRoles.includes("PATIENT")) {
        router.push("/patient");
      } else if (userRoles.includes("DOCTOR")) {
        router.push("/doctor");
      } else {
        router.push("/");
      }

      router.refresh();
    } catch (caught) {
      setError(getErrorMessage(caught));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="gh-form" onSubmit={handleSubmit} noValidate>
      <label className="gh-field">
        <span className="gh-field__label">Email</span>
        <Input
          type="email"
          name="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) => onChange("email", event.target.value)}
          placeholder="you@example.com"
          aria-invalid={Boolean(error)}
        />
      </label>

      <label className="gh-field">
        <span className="gh-field__label">Password</span>
        <Input
          type="password"
          name="password"
          autoComplete="current-password"
          value={form.password}
          onChange={(event) => onChange("password", event.target.value)}
          placeholder="Enter your password"
          aria-invalid={Boolean(error)}
        />
      </label>

      <div className="gh-form__controls">
        <Link href="/forgot-password" className="gh-link">
          Forgot password?
        </Link>
      </div>

      {error ? (
        <p className="gh-form__error" role="alert">
          {error}
        </p>
      ) : null}

      <Button type="submit" disabled={isSubmitting} loading={isSubmitting}>
        {isSubmitting ? "Signing in..." : "Sign in"}
      </Button>

      <p className="gh-form__meta">
        Need an account? <Link href="/sign-up">Create one</Link>
      </p>
    </form>
  );
}

type SignUpState = {
  name: string;
  email: string;
  password: string;
  role: "PATIENT" | "DOCTOR";
  specialization: string;
  licenseNumber: string;
  yearsOfExperience: string;
};

export function SignUpForm() {
  const router = useRouter();
  const [form, setForm] = useState<SignUpState>({
    name: "",
    email: "",
    password: "",
    role: "PATIENT",
    specialization: "",
    licenseNumber: "",
    yearsOfExperience: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onChange = (field: keyof SignUpState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const email = form.email.trim();
    const password = form.password.trim();
    const name = form.name.trim();
    const specialization = form.specialization.trim();
    const licenseNumber = form.licenseNumber.trim();
    const yearsOfExperience = form.yearsOfExperience.trim();

    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (
      password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/\d/.test(password)
    ) {
      setError(
        "Password must be at least 8 characters and include uppercase, lowercase, and a number.",
      );
      return;
    }

    const parsedYearsOfExperience = yearsOfExperience
      ? Number(yearsOfExperience)
      : null;

    if (
      yearsOfExperience &&
      (parsedYearsOfExperience === null ||
        !Number.isInteger(parsedYearsOfExperience) ||
        parsedYearsOfExperience < 0)
    ) {
      setError("Years of experience must be a non-negative whole number.");
      return;
    }

    setIsSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name || null,
          email,
          password,
          role: form.role,
          specialization:
            form.role === "DOCTOR" ? specialization || null : null,
          licenseNumber: form.role === "DOCTOR" ? licenseNumber || null : null,
          yearsOfExperience:
            form.role === "DOCTOR" ? parsedYearsOfExperience : null,
        }),
      });

      const payload = (await response.json()) as {
        error?: string;
        user?: unknown;
      };

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to create your account.");
      }

      setSuccess(
        "Account created. You can sign in and continue to the next step.",
      );
      setForm({
        name: "",
        email: "",
        password: "",
        role: "PATIENT",
        specialization: "",
        licenseNumber: "",
        yearsOfExperience: "",
      });
      setTimeout(() => router.push("/sign-in"), 900);
    } catch (caught) {
      setError(getErrorMessage(caught));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="gh-form" onSubmit={handleSubmit} noValidate>
      <fieldset className="gh-role-picker">
        <legend className="gh-field__label">I am joining as</legend>
        <div className="gh-role-picker__options">
          <label
            className={`gh-role-option${form.role === "PATIENT" ? " gh-role-option--selected" : ""}`}
          >
            <input
              type="radio"
              name="role"
              value="PATIENT"
              checked={form.role === "PATIENT"}
              onChange={() => onChange("role", "PATIENT")}
            />
            <span>
              <strong>Patient</strong>
              <small>Manage your care and appointments.</small>
            </span>
          </label>
          <label
            className={`gh-role-option${form.role === "DOCTOR" ? " gh-role-option--selected" : ""}`}
          >
            <input
              type="radio"
              name="role"
              value="DOCTOR"
              checked={form.role === "DOCTOR"}
              onChange={() => onChange("role", "DOCTOR")}
            />
            <span>
              <strong>Doctor</strong>
              <small>Join care teams and manage patients.</small>
            </span>
          </label>
        </div>
      </fieldset>

      <label className="gh-field">
        <span className="gh-field__label">Full name</span>
        <Input
          type="text"
          name="name"
          autoComplete="name"
          value={form.name}
          onChange={(event) => onChange("name", event.target.value)}
          placeholder="Jane Doe"
        />
      </label>

      {form.role === "DOCTOR" ? (
        <div className="gh-form__section">
          <div>
            <div className="gh-field__label">Professional details</div>
            <p className="gh-form__hint">
              These details are optional and can be completed while your profile
              is pending verification.
            </p>
          </div>
          <label className="gh-field">
            <span className="gh-field__label">Specialty</span>
            <Input
              type="text"
              name="specialization"
              value={form.specialization}
              onChange={(event) =>
                onChange("specialization", event.target.value)
              }
              placeholder="e.g. Internal Medicine"
            />
          </label>
          <label className="gh-field">
            <span className="gh-field__label">License number</span>
            <Input
              type="text"
              name="licenseNumber"
              value={form.licenseNumber}
              onChange={(event) =>
                onChange("licenseNumber", event.target.value)
              }
              placeholder="Optional"
            />
          </label>
          <label className="gh-field">
            <span className="gh-field__label">Years of experience</span>
            <Input
              type="number"
              name="yearsOfExperience"
              min="0"
              step="1"
              value={form.yearsOfExperience}
              onChange={(event) =>
                onChange("yearsOfExperience", event.target.value)
              }
              placeholder="Optional"
            />
          </label>
        </div>
      ) : null}

      <label className="gh-field">
        <span className="gh-field__label">Email</span>
        <Input
          type="email"
          name="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) => onChange("email", event.target.value)}
          placeholder="jane@example.com"
          aria-invalid={Boolean(error)}
        />
      </label>

      <label className="gh-field">
        <span className="gh-field__label">Password</span>
        <Input
          type="password"
          name="password"
          autoComplete="new-password"
          value={form.password}
          onChange={(event) => onChange("password", event.target.value)}
          placeholder="Create a secure password"
          aria-invalid={Boolean(error)}
        />
      </label>

      {error ? (
        <p className="gh-form__error" role="alert">
          {error}
        </p>
      ) : null}
      {success ? <p className="gh-form__success">{success}</p> : null}

      <Button type="submit" disabled={isSubmitting} loading={isSubmitting}>
        {isSubmitting ? "Creating account..." : "Create account"}
      </Button>

      <p className="gh-form__meta">
        Already have an account? <Link href="/sign-in">Sign in</Link>
      </p>
    </form>
  );
}

type ForgotPasswordState = {
  email: string;
};

export function ForgotPasswordForm() {
  const [form, setForm] = useState<ForgotPasswordState>({ email: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const email = form.email.trim();
    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const payload = (await response.json()) as {
        error?: string;
        ok?: boolean;
      };

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to request password reset.");
      }

      setSuccess(
        "If an account exists for that email, a reset link can be issued. Please check your inbox or continue with sign-in.",
      );
      setForm({ email: "" });
    } catch (caught) {
      setError(getErrorMessage(caught));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="gh-form" onSubmit={handleSubmit} noValidate>
      <label className="gh-field">
        <span className="gh-field__label">Email</span>
        <Input
          type="email"
          name="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) => setForm({ email: event.target.value })}
          placeholder="you@example.com"
          aria-invalid={Boolean(error)}
        />
      </label>

      {error ? (
        <p className="gh-form__error" role="alert">
          {error}
        </p>
      ) : null}
      {success ? <p className="gh-form__success">{success}</p> : null}

      <Button type="submit" disabled={isSubmitting} loading={isSubmitting}>
        {isSubmitting ? "Requesting reset..." : "Request reset"}
      </Button>

      <p className="gh-form__meta">
        Return to <Link href="/sign-in">sign in</Link>
      </p>
    </form>
  );
}

export function ResetPasswordForm() {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setToken(params.get("token") ?? "");
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!token) {
      setError(
        "Missing reset token. Please request a new password reset link.",
      );
      return;
    }

    if (
      password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/\d/.test(password)
    ) {
      setError(
        "Password must be at least 8 characters and include uppercase, lowercase, and a number.",
      );
      return;
    }

    setIsSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const payload = (await response.json()) as {
        error?: string;
        ok?: boolean;
      };

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to update password.");
      }

      setSuccess("Password updated. You can sign in with your new password.");
      setPassword("");
      setTimeout(() => router.push("/sign-in"), 1200);
    } catch (caught) {
      setError(getErrorMessage(caught));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="gh-form" onSubmit={handleSubmit} noValidate>
      <label className="gh-field">
        <span className="gh-field__label">New password</span>
        <Input
          type="password"
          name="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter a new password"
          aria-invalid={Boolean(error)}
        />
      </label>

      {error ? (
        <p className="gh-form__error" role="alert">
          {error}
        </p>
      ) : null}
      {success ? <p className="gh-form__success">{success}</p> : null}

      <Button type="submit" disabled={isSubmitting} loading={isSubmitting}>
        {isSubmitting ? "Updating password..." : "Update password"}
      </Button>
    </form>
  );
}

export function VerifyEmailStatus() {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<{
    kind: "idle" | "success" | "error";
    message: string;
  }>({
    kind: "idle",
    message: "Verifying your email address...",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setToken(params.get("token") ?? "");
  }, []);

  useEffect(() => {
    if (!token) {
      setStatus({
        kind: "error",
        message:
          "Missing verification token. Please request a new email verification link.",
      });
      return;
    }

    let isMounted = true;

    void (async () => {
      try {
        const response = await fetch("/api/auth/verify-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });

        const payload = (await response.json()) as {
          error?: string;
          ok?: boolean;
          message?: string;
        };

        if (!response.ok) {
          throw new Error(payload.error ?? "Unable to verify email address.");
        }

        if (!isMounted) {
          return;
        }

        setStatus({
          kind: "success",
          message:
            payload.message ??
            "Email verified successfully. You can now sign in.",
        });

        setTimeout(() => router.push("/sign-in"), 1200);
      } catch (caught) {
        if (!isMounted) {
          return;
        }

        setStatus({
          kind: "error",
          message: getErrorMessage(caught),
        });
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [router, token]);

  return (
    <div className="gh-form gh-alert">
      <p
        className={
          status.kind === "success"
            ? "gh-form__success"
            : status.kind === "error"
              ? "gh-form__error"
              : "gh-form__status"
        }
      >
        {status.message}
      </p>
      {status.kind !== "idle" ? (
        <Link
          href="/sign-in"
          className="gh-button gh-button--secondary gh-button--md"
        >
          Go to sign in
        </Link>
      ) : null}
    </div>
  );
}
