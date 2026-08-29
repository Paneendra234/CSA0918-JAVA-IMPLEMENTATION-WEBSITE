package com.hospital.management.controller.api;

import com.hospital.management.entity.Bed;
import com.hospital.management.entity.EmergencyCase;
import com.hospital.management.service.BedService;
import com.hospital.management.service.EmergencyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/emergency")
public class EmergencyApiController {

    @Autowired
    private EmergencyService emergencyService;

    @Autowired
    private BedService bedService;

    @GetMapping
    public List<EmergencyCase> getActiveEmergencies() {
        return emergencyService.getActiveEmergencies();
    }

    @PostMapping
    public ResponseEntity<EmergencyCase> registerEmergency(@RequestBody EmergencyCase emergencyCase) {
        EmergencyCase saved = emergencyService.registerEmergency(emergencyCase);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}/stage")
    public ResponseEntity<EmergencyCase> updateStage(@PathVariable Long id, @RequestParam String stage) {
        EmergencyCase updated = emergencyService.updateStage(id, stage);
        return ResponseEntity.ok(updated);
    }
}
