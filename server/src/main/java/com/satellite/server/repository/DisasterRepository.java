package com.satellite.server.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.satellite.server.model.DisasterAlert;

public interface DisasterRepository extends MongoRepository<DisasterAlert, String> {
    
}
