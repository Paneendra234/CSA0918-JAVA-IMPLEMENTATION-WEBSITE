package com.hospital.management.controller;

import com.hospital.management.dto.TokenRequestDto;
import com.hospital.management.entity.Department;
import com.hospital.management.entity.Token;
import com.hospital.management.service.DepartmentService;
import com.hospital.management.service.DoctorService;
import com.hospital.management.service.PatientService;
import com.hospital.management.service.TokenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequestMapping("/tokens")
public class TokenController {

    @Autowired
    private TokenService tokenService;

    @Autowired
    private DepartmentService departmentService;

    @Autowired
    private PatientService patientService;

    @Autowired
    private DoctorService doctorService;

    @GetMapping
    public String tokenQueueDashboard(@RequestParam(required = false, defaultValue = "1") Long deptId, Model model) {
        List<Department> departments = departmentService.getAllDepartments();
        Department activeDept = departmentService.getDepartmentById(deptId).orElse(departments.get(0));

        List<Token> waitingQueue = tokenService.getPrioritizedWaitingQueue(activeDept.getId());
        List<Token> allDeptTokens = tokenService.getAllTokens().stream().filter(t -> t.getDepartment().getId().equals(activeDept.getId())).toList();

        Token inConsult = allDeptTokens.stream()
                .filter(t -> "IN_CONSULTATION".equals(t.getStatus()) || "CALLED".equals(t.getStatus()))
                .findFirst().orElse(null);

        model.addAttribute("departments", departments);
        model.addAttribute("activeDept", activeDept);
        model.addAttribute("waitingQueue", waitingQueue);
        model.addAttribute("inConsult", inConsult);
        model.addAttribute("allTokens", allDeptTokens);

        return "tokens/list";
    }

    @GetMapping("/generate")
    public String tokenGenerateForm(@RequestParam(required = false) Long patientId, Model model) {
        model.addAttribute("tokenDto", new TokenRequestDto());
        model.addAttribute("patients", patientService.getAllPatients());
        model.addAttribute("departments", departmentService.getAllDepartments());
        model.addAttribute("doctors", doctorService.getAllDoctors());
        model.addAttribute("presetPatientId", patientId);
        return "tokens/generate";
    }

    @PostMapping("/generate")
    public String submitTokenGeneration(@ModelAttribute TokenRequestDto dto, Model model) {
        Token token = tokenService.generateToken(dto.getPatientId(), dto.getDepartmentId(), dto.getDoctorId(), dto.getVisitType(), dto.getPriority());
        return "redirect:/tokens/ticket/" + token.getId();
    }

    @GetMapping("/ticket/{id}")
    public String tokenTicketView(@PathVariable Long id, Model model) {
        Token token = tokenService.getTokenById(id)
                .orElseThrow(() -> new IllegalArgumentException("Token not found: " + id));
        model.addAttribute("token", token);
        return "tokens/ticket";
    }

    @PostMapping("/call/{deptId}")
    public String callNextToken(@PathVariable Long deptId, @RequestParam(required = false) Long doctorId) {
        tokenService.callNextToken(deptId, doctorId);
        return "redirect:/tokens?deptId=" + deptId;
    }

    @PostMapping("/status/{id}")
    public String updateTokenStatus(@PathVariable Long id, @RequestParam String status, @RequestParam(required = false, defaultValue = "1") Long deptId) {
        tokenService.updateStatus(id, status);
        return "redirect:/tokens?deptId=" + deptId;
    }

    @RequestMapping(value = "/cancel/{id}", method = {RequestMethod.GET, RequestMethod.POST})
    public String cancelToken(@PathVariable Long id, @RequestParam(required = false, defaultValue = "1") Long deptId) {
        tokenService.cancelToken(id, null);
        return "redirect:/patient/portal";
    }
}
