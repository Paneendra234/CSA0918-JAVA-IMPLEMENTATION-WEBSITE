package com.hospital.management.controller;

import com.hospital.management.service.AuditLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class AuditLogsController {

    @Autowired
    private AuditLogService auditLogService;

    @GetMapping("/audit-logs")
    public String auditLogs(Model model) {
        model.addAttribute("auditLogs", auditLogService.getRecentAuditLogs());
        return "audit-logs/list";
    }

    @GetMapping("/settings")
    public String settings(Model model) {
        return "settings/index";
    }
}
