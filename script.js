// Import jQuery
const $ = window.jQuery

$(document).ready(() => {
  

  // Header scroll effect
  $(window).scroll(function () {
    if ($(this).scrollTop() > 100) {
      $(".header").addClass("scrolled")
    } else {
      $(".header").removeClass("scrolled")
    }
  })

  // Smooth scrolling for navigation links
  $(".nav-links a, .cta-buttons a").click(function (e) {
    e.preventDefault()
    const target = $(this).attr("href")
    if (target.startsWith("#")) {
      $("html, body").animate(
        {
          scrollTop: $(target).offset().top - 80,
        },
        800,
      )
    }
  })

  // Mobile menu toggle
  $(".mobile-menu-btn").click(function () {
    $(".nav-links").toggleClass("active")
    $(this).find("i").toggleClass("fa-bars fa-times")
  })

  // Skills animation on scroll
  function animateSkills() {
    $(".skill-progress").each(function () {
      const skillBar = $(this)
      const skillPercentage = skillBar.data("width")
      const skillTop = skillBar.offset().top
      const windowBottom = $(window).scrollTop() + $(window).height()

      if (skillTop < windowBottom - 100) {
        skillBar.animate(
          {
            width: skillPercentage + "%",
          },
          1500,
        )
      }
    })
  }

  // Trigger skills animation on scroll
  $(window).scroll(() => {
    animateSkills()
  })

  // Projects filter functionality
  function initProjectFiltering() {
    $(".filter-btn")
      .off("click")
      .click(function () {
        const filter = $(this).data("filter")

        // Update active button
        $(".filter-btn").removeClass("active")
        $(this).addClass("active")

        // Filter projects
        $(".project-card").each(function () {
          const category = $(this).data("category")

          if (filter === "all" || category === filter) {
            $(this).removeClass("hidden")
          } else {
            $(this).addClass("hidden")
          }
        })
      })
  }

  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in-up")
      }
    })
  }, observerOptions)

  // Observe elements for animation
  $(".section, .project-card, .timeline-item, .skill-category").each(function () {
    observer.observe(this)
  })

  // Contact form handling
  $("#contactForm").submit(function (e) {
    e.preventDefault()

    // Get form data
    const formData = {
      name: $("#name").val(),
      email: $("#email").val(),
      subject: $("#subject").val(),
      message: $("#message").val(),
    }

    // Simple validation
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.")
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address.")
      return
    }

    // Simulate form submission
    const submitBtn = $(this).find('button[type="submit"]')
    const originalText = submitBtn.text()

    submitBtn.text("Sending...").prop("disabled", true)

    // Simulate API call
    setTimeout(() => {
      alert("Thank you for your message! I'll get back to you soon.")
      $("#contactForm")[0].reset()
      submitBtn.text(originalText).prop("disabled", false)
    }, 2000)
  })

  // Typing effect for hero section
  function typeWriter(element, text, speed = 100) {
    let i = 0
    element.innerHTML = ""

    function type() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i)
        i++
        setTimeout(type, speed)
      }
    }
    type()
  }

  // Initialize typing effect
  setTimeout(() => {
    const heroTitle = document.querySelector(".hero h1")
    if (heroTitle) {
      const originalText = heroTitle.innerHTML
      typeWriter(heroTitle, originalText, 50)
    }
  }, 500)

  // Parallax effect for hero section
  $(window).scroll(function () {
    const scrolled = $(this).scrollTop()
    const parallax = $(".hero")
    const speed = scrolled * 0.5

    parallax.css("transform", "translateY(" + speed + "px)")
  })

  // Add hover effects to project cards
  $(".project-card").hover(
    function () {
      $(this).find(".project-image").css("transform", "scale(1.05)")
    },
    function () {
      $(this).find(".project-image").css("transform", "scale(1)")
    },
  )

  // Dynamic year in footer
  const currentYear = new Date().getFullYear()
  $(".footer p").html(`&copy; ${currentYear} Your Name. All rights reserved.`)

  const themeToggle = $("#themeToggle")
  const body = $("body")
  const icon = themeToggle.find("i")

  // Load saved theme
  const savedTheme = localStorage.getItem("theme") || "light"
  body.attr("data-theme", savedTheme)
  updateThemeIcon(savedTheme)

  themeToggle.click(function () {
    const currentTheme = body.attr("data-theme")
    const newTheme = currentTheme === "light" ? "dark" : "light"

    // Add rotation animation
    $(this).addClass("rotating")
    setTimeout(() => $(this).removeClass("rotating"), 300)

    body.attr("data-theme", newTheme)
    localStorage.setItem("theme", newTheme)
    updateThemeIcon(newTheme)
  })

  function updateThemeIcon(theme) {
    icon.removeClass("fa-sun fa-moon")
    icon.addClass(theme === "light" ? "fa-moon" : "fa-sun")
  }

  function initParticles() {
    const canvas = document.getElementById("particles-canvas")
    const ctx = canvas.getContext("2d")

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = []
    const particleCount = 50

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.vx = (Math.random() - 0.5) * 0.5
        this.vy = (Math.random() - 0.5) * 0.5
        this.size = Math.random() * 2 + 1
        this.opacity = Math.random() * 0.5 + 0.2
      }

      update() {
        this.x += this.vx
        this.y += this.vy

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(22, 78, 99, ${this.opacity})`
        ctx.fill()
      }
    }

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle) => {
        particle.update()
        particle.draw()
      })

      // Draw connections
      particles.forEach((particle, i) => {
        particles.slice(i + 1).forEach((otherParticle) => {
          const dx = particle.x - otherParticle.x
          const dy = particle.y - otherParticle.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) {
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(otherParticle.x, otherParticle.y)
            ctx.strokeStyle = `rgba(22, 78, 99, ${0.1 * (1 - distance / 100)})`
            ctx.stroke()
          }
        })
      })

      requestAnimationFrame(animate)
    }

    animate()

    // Resize handler
    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    })
  }

  function hideLoader() {
    const loader = $("#loadingOverlay")
    setTimeout(() => {
      loader.addClass("hidden")
      // Initialize particles after loading
      initParticles()
      // Add entrance animations
      $(".hero-content").addClass("fade-in-up")
    }, 1000)
  }

  function initMouseTrail() {
    const trail = []
    const trailLength = 20

    $(document).mousemove((e) => {
      trail.push({ x: e.clientX, y: e.clientY, time: Date.now() })

      if (trail.length > trailLength) {
        trail.shift()
      }

      // Clear previous trail
      $(".mouse-trail").remove()

      // Create new trail elements
      trail.forEach((point, index) => {
        const age = Date.now() - point.time
        const opacity = Math.max(0, 1 - age / 1000)
        const size = Math.max(0, 10 - index)

        if (opacity > 0) {
          const trailElement = $(`<div class="mouse-trail"></div>`)
          trailElement.css({
            position: "fixed",
            left: point.x - size / 2,
            top: point.y - size / 2,
            width: size,
            height: size,
            background: `rgba(22, 78, 99, ${opacity * 0.3})`,
            borderRadius: "50%",
            pointerEvents: "none",
            zIndex: 9998,
          })
          $("body").append(trailElement)

          setTimeout(() => {
            trailElement.remove()
          }, 100)
        }
      })
    })
  }

  function initScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("fade-in-up")
          }, index * 100)
        }
      })
    }, observerOptions)

    $(".section, .project-card, .timeline-item, .skill-category").each(function () {
      observer.observe(this)
    })
  }

  // GitHub repositories fetching functionality
  let allRepos = [] // Store all repositories globally
  let displayedReposCount = 6 // Track how many repos are currently displayed

  async function fetchGitHubData() {
    try {
      // Fetch user profile data
      const userResponse = await fetch("https://api.github.com/users/shamimrpi")
      const userData = await userResponse.json()

      const reposResponse = await fetch("https://api.github.com/users/shamimrpi/repos?sort=updated&per_page=100")
      const repos = await reposResponse.json()

      if (userData) {
        updateProfileData(userData)
      }

      if (repos && repos.length > 0) {
        allRepos = repos
          .filter((repo) => !repo.fork)
          .sort((a, b) => {
            const scoreA = (a.stargazers_count || 0) + (a.forks_count || 0) * 2
            const scoreB = (b.stargazers_count || 0) + (b.forks_count || 0) * 2
            return scoreB - scoreA
          })

        displayGitHubProjects(allRepos.slice(0, displayedReposCount))

        updateLoadMoreButton()
      }

      // Fetch work experience data
      await fetchWorkExperience()
    } catch (error) {
      console.log("Error fetching GitHub data:", error)
      // Keep default content if API fails
    }
  }

  function updateProfileData(userData) {
    // Update hero section with real data
    let nameText = userData.name || "Md. Shamim Miah";
    $(".hero h1").text(userData.name || nameText)
    $(".username").text(userData.name || nameText)
    $(".gradient-text").text(userData.name || nameText)
    let bioText = userData.bio || "Software Engineer & Developer";
    $(".hero .subtitle").text(userData.bio ||bioText)

    

    // Update profile image if available
    if (userData.avatar_url) {
      $(".profile-image img").attr("src", userData.avatar_url)
      $(".profile-image img").attr("alt", userData.name || "Profile Picture")
    }

    // Update about section
    const aboutText = userData.bio
      ? `${userData.bio}. I'm passionate about creating innovative web solutions and have ${userData.public_repos} public repositories on GitHub.`
      : `I'm a passionate Full Stack Developer with expertise in modern web technologies. I love creating innovative solutions and have ${userData.public_repos} public repositories showcasing my work.`

    $(".about-content p").first().text(aboutText)

    // Update social links
    if (userData.html_url) {
      $('.social-links a[href*="github"]').attr("href", userData.html_url)
    }

    if (userData.blog) {
      $(".social-links").append(`<a href="${userData.blog}" target="_blank"><i class="fas fa-globe"></i></a>`)
    }

    // Update footer with real name
    $(".footer p").html(`&copy; 2021 - ${new Date().getFullYear()} ${nameText}. All rights reserved.`)

    // Update stats if available
    if (userData.followers !== undefined) {
      $(".stats-grid").html(`
        <div class="stat-item">
          <h3>${userData.public_repos}</h3>
          <p>Projects</p>
        </div>
        <div class="stat-item">
          <h3>${userData.followers}</h3>
          <p>Followers</p>
        </div>
        <div class="stat-item">
          <h3>${userData.following}</h3>
          <p>Following</p>
        </div>
        <div class="stat-item">
          <h3>${userData.created_at ? new Date().getFullYear() - new Date(userData.created_at).getFullYear() : "5+"}+</h3>
          <p>Years Experience</p>
        </div>
      `)
    }
  }

  function displayGitHubProjects(repos) {
    const projectsGrid = $(".projects-grid")

    if (displayedReposCount === 6) {
      projectsGrid.empty()
    }

    repos.forEach((repo, index) => {
      const languages = repo.language ? [repo.language] : ["JavaScript"]
      const description = repo.description || "A project showcasing modern development practices"

      // Enhanced category detection
      let category = "web"
      const repoName = repo.name.toLowerCase()
      const repoDesc = (repo.description || "").toLowerCase()

      if (
        repoName.includes("mobile") ||
        repoName.includes("android") ||
        repoName.includes("ios") ||
        repo.language === "Swift" ||
        repo.language === "Kotlin" ||
        repo.language === "Dart"
      ) {
        category = "mobile"
      } else if (
        repoName.includes("design") ||
        repoName.includes("ui") ||
        repoName.includes("figma") ||
        repoDesc.includes("design") ||
        repoDesc.includes("ui")
      ) {
        category = "ui"
      } else if (
        repoName.includes("api") ||
        repoName.includes("backend") ||
        repoName.includes("server") ||
        repo.language === "Python" ||
        repo.language === "Java" ||
        repo.language === "Go"
      ) {
        category = "backend"
      }

      // Enhanced icon selection
      let icon = "fas fa-code"
      if (repoName.includes("ecommerce") || repoName.includes("shop") || repoName.includes("store")) {
        icon = "fas fa-shopping-cart"
      } else if (repoName.includes("task") || repoName.includes("todo") || repoName.includes("management")) {
        icon = "fas fa-tasks"
      } else if (repoName.includes("weather") || repoName.includes("climate")) {
        icon = "fas fa-cloud-sun"
      } else if (repoName.includes("portfolio") || repoName.includes("resume")) {
        icon = "fas fa-user"
      } else if (repoName.includes("blog") || repoName.includes("cms")) {
        icon = "fas fa-blog"
      } else if (repoName.includes("chat") || repoName.includes("message")) {
        icon = "fas fa-comments"
      } else if (repoName.includes("game") || repoName.includes("play")) {
        icon = "fas fa-gamepad"
      } else if (repoName.includes("dashboard") || repoName.includes("admin")) {
        icon = "fas fa-chart-bar"
      }

      // Format repository name for display
      const displayName = repo.name
        .replace(/-/g, " ")
        .replace(/_/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase())

      // Get additional topics/technologies
      const allTechs = [...languages]
      if (repo.topics && repo.topics.length > 0) {
        allTechs.push(...repo.topics.slice(0, 3))
      }

      const projectCard = `
        <div class="project-card" data-category="${category}">
          <div class="project-image">
            <i class="${icon}"></i>
            ${repo.stargazers_count > 0 ? `<div class="project-stats"><i class="fas fa-star"></i> ${repo.stargazers_count}</div>` : ""}
          </div>
          <div class="project-content">
            <h3>${displayName}</h3>
            <p>${description}</p>
            <div class="project-tech">
              ${allTechs
                .slice(0, 4)
                .map((tech) => `<span class="tech-tag">${tech}</span>`)
                .join("")}
            </div>
            <div class="project-links">
              <a href="${repo.html_url}" target="_blank"><i class="fab fa-github"></i> Code</a>
              ${repo.homepage ? `<a href="${repo.homepage}" target="_blank"><i class="fas fa-external-link-alt"></i> Live Demo</a>` : ""}
              ${
                repo.stargazers_count > 0 || repo.forks_count > 0
                  ? `<div class="repo-stats">
                  ${repo.stargazers_count > 0 ? `<span><i class="fas fa-star"></i> ${repo.stargazers_count}</span>` : ""}
                  ${repo.forks_count > 0 ? `<span><i class="fas fa-code-branch"></i> ${repo.forks_count}</span>` : ""}
                </div>`
                  : ""
              }
            </div>
          </div>
        </div>
      `

      projectsGrid.append(projectCard)
    })

    // Re-initialize project filtering
    initProjectFiltering()
  }

  function updateLoadMoreButton() {
    const loadMoreBtn = $("#loadMoreProjects")
    if (displayedReposCount >= allRepos.length) {
      loadMoreBtn.hide()
    } else {
      loadMoreBtn.show()
      loadMoreBtn.find(".btn-text").text(`Load More Projects (${allRepos.length - displayedReposCount} remaining)`)
    }
  }

  function loadMoreProjects() {
    const nextBatch = allRepos.slice(displayedReposCount, displayedReposCount + 6)
    displayedReposCount += nextBatch.length

    displayGitHubProjects(nextBatch)
    updateLoadMoreButton()

    // Animate new cards
    setTimeout(() => {
      $(".project-card").slice(-nextBatch.length).addClass("fade-in-up")
    }, 100)
  }

  $(document).on("click", "#loadMoreProjects", () => {
    loadMoreProjects()
  })

  $(document).on("click", '.filter-btn[data-filter="all"]', () => {
    if (displayedReposCount < allRepos.length) {
      loadMoreProjects()
    }
  })

  // Fetch and display work experience from GitHub API
  async function fetchWorkExperience() {
    try {
      const response = await fetch("https://raw.githubusercontent.com/shamimrpi/portfolio-data/main/experience.json")
      const experienceData = await response.json()

      if (experienceData && experienceData.length > 0) {
        displayWorkExperience(experienceData)
      }
    } catch (error) {
      console.log("Error fetching experience data:", error)
      // Keep default experience content if API fails
    }
  }

  function displayWorkExperience(experiences) {
    const timeline = $(".timeline")
    timeline.empty()

    experiences.forEach((exp, index) => {
      const timelineItem = `
        <div class="timeline-item">
          <div class="timeline-content">
            <div class="timeline-date">${exp.duration}</div>
            <h3 class="timeline-title">${exp.title}</h3>
            <div class="timeline-company">${exp.company}</div>
            <div class="timeline-location">${exp.location}</div>
            <div class="timeline-responsibilities">
              <h4>Key Responsibilities:</h4>
              <ul>
                ${exp.responsibilities.map((responsibility) => `<li>${responsibility}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      `
      timeline.append(timelineItem)
    })
  }

  fetchGitHubData()

  hideLoader()
  initMouseTrail()
  initScrollAnimations()

  // Add floating animation to random elements
  setInterval(() => {
    $(".skill-category, .project-card").each(function () {
      if (Math.random() > 0.7) {
        $(this).addClass("floating")
        setTimeout(() => $(this).removeClass("floating"), 6000)
      }
    })
  }, 10000)
})

// Additional vanilla JavaScript for enhanced functionality
document.addEventListener("DOMContentLoaded", () => {
  // Add custom cursor effect
  const cursor = document.createElement("div")
  cursor.className = "custom-cursor"
  document.body.appendChild(cursor)

  document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px"
    cursor.style.top = e.clientY + "px"
  })

  // Add click ripple effect
  document.addEventListener("click", (e) => {
    const ripple = document.createElement("div")
    ripple.className = "ripple"
    ripple.style.left = e.clientX + "px"
    ripple.style.top = e.clientY + "px"
    document.body.appendChild(ripple)

    setTimeout(() => {
      ripple.remove()
    }, 600)
  })

  // Preload images
  const images = ["/professional-developer-headshot.png"]

  images.forEach((src) => {
    const img = new Image()
    img.src = src
  })
})
