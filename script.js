// 모바일 내비게이션 토글
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav-link");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.classList.remove("is-open");
    });
  });
}

// 스크롤 리빌 애니메이션
const revealElements = [];

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // reveal 클래스 자동 추가
  const candidates = document.querySelectorAll(
    ".about-card, .project-card, .contact-form, .contact-aside, .section-header"
  );
  candidates.forEach((el) => {
    el.classList.add("reveal");
    revealElements.push(el);
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    // 폴백: 애니메이션 없이 모두 표시
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }
});

// 간단한 contact 폼 검증 (프론트엔드 전용)
const contactForm = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");

function setFieldError(fieldName, message) {
  const errorEl = document.querySelector(`.field-error[data-for="${fieldName}"]`);
  if (errorEl) {
    errorEl.textContent = message || "";
  }
}

function clearErrors() {
  document.querySelectorAll(".field-error").forEach((el) => {
    el.textContent = "";
  });
  if (statusEl) {
    statusEl.textContent = "";
  }
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors();

    const formData = new FormData(contactForm);
    const name = formData.get("name")?.toString().trim() || "";
    const email = formData.get("email")?.toString().trim() || "";
    const subject = formData.get("subject")?.toString().trim() || "";
    const message = formData.get("message")?.toString().trim() || "";

    let hasError = false;

    if (!name) {
      setFieldError("name", "이름을 입력해주세요.");
      hasError = true;
    }

    if (!email) {
      setFieldError("email", "이메일을 입력해주세요.");
      hasError = true;
    } else if (!isValidEmail(email)) {
      setFieldError("email", "올바른 이메일 형식이 아닙니다.");
      hasError = true;
    }

    if (!subject) {
      setFieldError("subject", "제목을 입력해주세요.");
      hasError = true;
    }

    if (!message) {
      setFieldError("message", "메시지를 입력해주세요.");
      hasError = true;
    }

    if (hasError) {
      if (statusEl) {
        statusEl.textContent = "입력하신 내용을 다시 확인해주세요.";
      }
      return;
    }

    // 실제 백엔드 연동이 없는 데모용 처리
    if (statusEl) {
      statusEl.textContent = "메시지가 전송된 것처럼 동작합니다 🙂 (백엔드 연동 필요)";
    }
    contactForm.reset();
  });
}

