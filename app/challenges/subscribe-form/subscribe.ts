// PROVIDED: do not edit.
// Resolves after 1 second. Rejects if the email contains "fail".
export function subscribe(email: string): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email.includes("fail")) reject(new Error("Subscription failed"));
      else resolve();
    }, 1000);
  });
}
