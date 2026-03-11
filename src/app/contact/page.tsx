"use client";

import { useState } from "react";
import { Column, Row, Heading, Text, Input, Button, Meta, Schema } from "@once-ui-system/core";
import { baseURL, contact, person, about } from "@/resources";
import styles from "./contact.module.scss";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitStatus("idle"), 5000);
      } else {
        setSubmitStatus("error");
        setTimeout(() => setSubmitStatus("idle"), 5000);
      }
    } catch (error) {
      console.error("Error:", error);
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Column maxWidth="s" paddingTop="32" paddingBottom="32" gap="xl" horizontal="center" className={styles.container}>
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={contact.path}
        title={contact.title}
        description={contact.description}
        image={`/api/og/generate?title=${encodeURIComponent(contact.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <Column gap="m" align="center" horizontal="center">
        <Heading variant="heading-strong-xl" align="center">
          Get in touch
        </Heading>
        <Text variant="body-default-m" onBackground="neutral-weak" align="center">
          Have a question or want to work together? I'd love to hear from you.
        </Text>
      </Column>

      <form onSubmit={handleSubmit} className={styles.form}>
        <Column gap="l" fillWidth>
          <Column gap="s" className={styles.formGroup}>
            <Text variant="body-default-s" onBackground="neutral-strong">
              Name
            </Text>
            <Input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </Column>

          <Column gap="s" className={styles.formGroup}>
            <Text variant="body-default-s" onBackground="neutral-strong">
              Email
            </Text>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
          </Column>

          <Column gap="s" className={styles.formGroup}>
            <Text variant="body-default-s" onBackground="neutral-strong">
              Message
            </Text>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your message..."
              required
              className={styles.textarea}
            />
          </Column>

          <Column gap="m" marginTop="m" className={styles.formGroup}>
            <Button
              type="submit"
              disabled={isSubmitting}
              variant="primary"
              fillWidth
              className={styles.button}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>

            {submitStatus === "success" && (
              <Text variant="body-default-s" className={styles.success}>
                ✓ Message sent successfully! I'll get back to you soon.
              </Text>
            )}

            {submitStatus === "error" && (
              <Text variant="body-default-s" className={styles.error}>
                ✗ Something went wrong. Please try again or email me directly.
              </Text>
            )}
          </Column>
        </Column>
      </form>

      <Column gap="m" marginTop="xl" paddingTop="xl" fillWidth>
        <Text variant="body-default-s" onBackground="neutral-weak">
          Or reach out directly:
        </Text>
        <Text variant="body-default-m">
          <strong>{person.email}</strong>
        </Text>
      </Column>
    </Column>
  );
}
