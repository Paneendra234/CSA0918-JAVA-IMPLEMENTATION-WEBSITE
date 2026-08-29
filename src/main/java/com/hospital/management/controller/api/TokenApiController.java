package com.hospital.management.controller.api;

import com.hospital.management.dto.TokenRequestDto;
import com.hospital.management.entity.Token;
import com.hospital.management.service.TokenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tokens")
public class TokenApiController {

    @Autowired
    private TokenService tokenService;

    @GetMapping
    public List<Token> getAllTokens() {
        return tokenService.getAllTokens();
    }

    @GetMapping("/dept/{departmentId}")
    public List<Token> getPrioritizedQueue(@PathVariable Long departmentId) {
        return tokenService.getPrioritizedWaitingQueue(departmentId);
    }

    @PostMapping
    public ResponseEntity<Token> generateToken(@RequestBody TokenRequestDto dto) {
        Token token = tokenService.generateToken(dto.getPatientId(), dto.getDepartmentId(), dto.getDoctorId(), dto.getVisitType(), dto.getPriority());
        return ResponseEntity.ok(token);
    }

    @PutMapping("/{id}/call")
    public ResponseEntity<Token> callNextToken(@PathVariable Long id, @RequestParam(required = false) Long doctorId) {
        Token token = tokenService.callNextToken(id, doctorId);
        return token != null ? ResponseEntity.ok(token) : ResponseEntity.notFound().build();
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Token> updateTokenStatus(@PathVariable Long id, @RequestParam String status) {
        Token token = tokenService.updateStatus(id, status);
        return ResponseEntity.ok(token);
    }
}
