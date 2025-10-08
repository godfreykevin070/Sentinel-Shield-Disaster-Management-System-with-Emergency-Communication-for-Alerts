package com.satellite.server.controller;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.satellite.server.model.DisasterAlert;
import com.satellite.server.repository.DisasterRepository;

import java.util.List;

@RestController
@RequestMapping("/api/DisasterAlerts")
@CrossOrigin(
    origins = "http://localhost:5173", 
    allowedHeaders = "*", 
    methods = { 
        RequestMethod.GET, 
        RequestMethod.POST,
        RequestMethod.PUT, 
        RequestMethod.DELETE 
    }
)
public class DisasterController {
    private final DisasterRepository repository;

    public DisasterController(DisasterRepository repository) {
        this.repository = repository;
    }

    // GET all - force JSON response
    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public List<DisasterAlert> getAll() {
        return repository.findAll();
    }

    // GET by ID - force JSON response
    @GetMapping(value = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public DisasterAlert getById(@PathVariable String id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("DisasterAlert not found"));
    }

    // CREATE new - expect and return JSON
    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, 
                 produces = MediaType.APPLICATION_JSON_VALUE)
    public DisasterAlert create(@RequestBody DisasterAlert disasterAlert) {
        return repository.save(disasterAlert);
    }

    // UPDATE existing - expect and return JSON
    @PutMapping(value = "/{id}", 
                consumes = MediaType.APPLICATION_JSON_VALUE,
                produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<DisasterAlert> updateAlert(
            @PathVariable String id,
            @RequestBody DisasterAlert updated) {

        return repository.findById(id).map(existing -> {
            existing.setEventId(updated.getEventId());
            existing.setEventType(updated.getEventType());
            existing.setTitle(updated.getTitle());
            existing.setDescription(updated.getDescription());
            existing.setCountry(updated.getCountry());
            existing.setLocation(updated.getLocation());
            existing.setRiskLevel(updated.getRiskLevel());
            existing.setSeverity(updated.getSeverity());
            existing.setPopulationAtRisk(updated.getPopulationAtRisk());
            existing.setTimeStamp(updated.getTimeStamp());
            existing.setIsCurrent(updated.getIsCurrent());
            existing.setAlertSent(updated.getAlertSent());

            DisasterAlert saved = repository.save(existing);
            return ResponseEntity.ok(saved);
        }).orElseGet(() -> ResponseEntity.notFound().build());
    }

    // DELETE by ID
    @DeleteMapping("/{id}")
    public void delete(@PathVariable String id) {
        repository.deleteById(id);
    }
}