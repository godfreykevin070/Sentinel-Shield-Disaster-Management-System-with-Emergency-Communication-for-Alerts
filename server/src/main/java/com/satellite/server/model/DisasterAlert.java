package com.satellite.server.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import com.fasterxml.jackson.annotation.JsonProperty;

@Data
@Document(collection = "DisasterAlerts")
public class DisasterAlert {
    @Id
    private String id;
    private String eventId;
    private String eventType;
    private String title;
    private String description;
    private String country;
    private Location location;
    private RiskLevel riskLevel;
    private Severity severity;
    private PopulationAtRisk populationAtRisk;
    private String timeStamp;
    private String isCurrent;
    private String alertSent;

    @Data
    public static class Location {
        @Field("geo:lat")
        @JsonProperty("geo_lat")
        private String geoLat;

        @Field("geo:long")
        @JsonProperty("geo_long")
        private String geoLong;
    }

    @Data
    public static class RiskLevel {
        private String alertLevel;
        private String alertScore;
    }

    @Data
    public static class Severity {
        @Field("_")
        @JsonProperty("value")
        private String underscoreValue;

        @Field("$")
        @JsonProperty("unit_value")
        private UnitValue dollarValue;
    }

    @Data
    public static class PopulationAtRisk {
        @Field("_")
        @JsonProperty("value")
        private String underscoreValue;

        @Field("$")
        @JsonProperty("unit_value")
        private UnitValue dollarValue;
    }

    @Data
    public static class UnitValue {
        private String unit;
        private String value;
    }
}
