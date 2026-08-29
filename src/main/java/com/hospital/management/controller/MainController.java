package com.hospital.management.controller;

import com.hospital.management.entity.User;
import com.hospital.management.security.CustomUserDetails;
import com.hospital.management.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;

@Controller
public class MainController {

    @Autowired
    private PatientService patientService;

    @Autowired
    private DoctorService doctorService;

    @Autowired
    private DepartmentService departmentService;

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private UserDetailsService userDetailsService;

    @GetMapping("/")
    public String landingPage(Model model) {
        model.addAttribute("totalPatients", patientService.getTotalPatientsCount());
        model.addAttribute("departmentsCount", departmentService.getAllDepartments().size());
        model.addAttribute("doctorsCount", doctorService.getAllDoctors().size());
        return "index";
    }

    @GetMapping("/login")
    public String loginPage(@RequestParam(required = false) String error, @RequestParam(required = false) String logout, Model model) {
        if (error != null) {
            model.addAttribute("errorMessage", "Invalid username, password, or role. Please try again.");
        }
        if (logout != null) {
            model.addAttribute("infoMessage", "You have been logged out successfully.");
        }
        return "login";
    }

    @GetMapping("/demo-login/{role}")
    public String demoLogin(@PathVariable String role, HttpServletRequest request) {
        String email;
        switch (role.toLowerCase()) {
            case "admin": email = "admin@hospital.com"; break;
            case "doctor": email = "doctor@hospital.com"; break;
            case "receptionist": email = "reception@hospital.com"; break;
            case "nurse": email = "nurse@hospital.com"; break;
            case "emergency": email = "emergency@hospital.com"; break;
            case "patient": email = "patient@hospital.com"; break;
            default: email = "admin@hospital.com"; break;
        }

        UserDetails userDetails = userDetailsService.loadUserByUsername(email);
        UsernamePasswordAuthenticationToken auth = new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
        SecurityContextHolder.getContext().setAuthentication(auth);

        HttpSession session = request.getSession(true);
        session.setAttribute(HttpSessionSecurityContextRepository.SPRING_SECURITY_CONTEXT_KEY, SecurityContextHolder.getContext());

        return "redirect:/dashboard";
    }

    @GetMapping("/dashboard")
    public String dashboard(Model model) {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (principal instanceof CustomUserDetails) {
            User user = ((CustomUserDetails) principal).getUser();
            String role = user.getRole();

            model.addAttribute("user", user);
            model.addAttribute("notifications", notificationService.getRecentNotifications());
            model.addAttribute("unreadNotifCount", notificationService.getUnreadCount());

            if ("ROLE_ADMIN".equals(role)) {
                return "redirect:/admin/dashboard";
            } else if ("ROLE_DOCTOR".equals(role)) {
                return "redirect:/doctor/dashboard";
            } else if ("ROLE_RECEPTIONIST".equals(role)) {
                return "redirect:/reception/dashboard";
            } else if ("ROLE_NURSE".equals(role)) {
                return "redirect:/nurse/dashboard";
            } else if ("ROLE_EMERGENCY".equals(role)) {
                return "redirect:/emergency/dashboard";
            } else if ("ROLE_PATIENT".equals(role)) {
                return "redirect:/patient/dashboard";
            }
        }
        return "redirect:/patient/dashboard";
    }

    @GetMapping("/access-denied")
    public String accessDenied() {
        return "access-denied";
    }
}
