package com.example.jira.model;

import org.bson.types.ObjectId;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.Instant;
import java.util.List;

@Document(collection = "issues")
public class Issue {

    @Id
    private ObjectId id;
    private String key;
    private String title;
    private String description;
    private String type;
    private String status;
    private String priority;
    private String projectId;
    private String reporterId;
    private String assigneeId;
    private int order;
    private Instant createdAt;
    private Instant updatedAt;

    // Task 1 Fields
    private String parentTaskId;
    private List<String> subTaskIds;
    private List<String> dependencyIds;
    private List<String> comments;

    // --- GETTERS AND SETTERS ---

    public ObjectId getId() { return id; }
    public void setId(ObjectId id) { this.id = id; }

    public String getKey() { return key; }
    public void setKey(String key) { this.key = key; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }

    public String getProjectId() { return projectId; }
    public void setProjectId(String projectId) { this.projectId = projectId; }

    public String getReporterId() { return reporterId; }
    public void setReporterId(String reporterId) { this.reporterId = reporterId; }

    public String getAssigneeId() { return assigneeId; }
    public void setAssigneeId(String assigneeId) { this.assigneeId = assigneeId; }

    public int getOrder() { return order; }
    public void setOrder(int order) { this.order = order; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }

    // Task 1 Getters and Setters
    public String getParentTaskId() {
        return parentTaskId;
    }

    public void setParentTaskId(String parentTaskId) {
        this.parentTaskId = parentTaskId;
    }

    public List<String> getSubTaskIds() {
        return subTaskIds;
    }

    public void setSubTaskIds(List<String> subTaskIds) {
        this.subTaskIds = subTaskIds;
    }

    public List<String> getDependencyIds() {
        return dependencyIds;
    }

    public void setDependencyIds(List<String> dependencyIds) {
        this.dependencyIds = dependencyIds;
    }

    public List<String> getComments() {
        return comments;
    }

    public void setComments(List<String> comments) {
        this.comments = comments;
    }
}