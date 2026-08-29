package com.hospital.management.controller.api;

import com.hospital.management.entity.Bed;
import com.hospital.management.service.BedService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/beds")
public class BedApiController {

    @Autowired
    private BedService bedService;

    @GetMapping
    public List<Bed> getAllBeds() {
        return bedService.getAllBeds();
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Bed> updateBedStatus(@PathVariable Long id, @RequestParam String status) {
        Bed updated = bedService.updateBedStatus(id, status);
        return ResponseEntity.ok(updated);
    }
}
