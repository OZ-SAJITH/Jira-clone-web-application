"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAuth } from "@/lib/AuthContext";
import axiosInstance from "@/lib/Axiosinstance";
import { Mail, Trash2, UserPlus } from "lucide-react";
import React, { useEffect, useState } from "react";

const TeamPage = () => {
  const { selectedProject, setSelectedProject } = useAuth();
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchMembers = async () => {
    if (!selectedProject?.id) return;
    try {
      setLoading(true);
      const res = await axiosInstance.get(
        `/api/projects/${selectedProject?.id}`
      );
      setTeamMembers(res.data.members || []);
    } catch (error) {
      console.error("Failed to fetch team members:", error);
      setTeamMembers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, [selectedProject?.id]);

  const handleAddmember = async () => {
    if (!selectedProject) return;
    const name = prompt("Enter member name:");
    if (!name) return;

    const email =
      prompt("Enter member email:") ||
      `${name.toLowerCase().replace(/\s+/g, ".")}@example.com`;

    const groupInput =
      prompt("Enter group (Engineering / Design / Admin):") || "Engineering";
    
    const password = email.split("@")[0] + "@123";
    const avatar = `https://i.pravatar.cc/150?u=${encodeURIComponent(email)}`;
    
    try {
      setLoading(true);
      const res = await axiosInstance.post("/api/users/signup", {
        name: name,
        email: email,
        password: password,
        role: "MEMBER",
        group: groupInput,
        avatar: avatar,
      });
      
      const newuser = res.data;
      const updatedmemberids = Array.from(
        new Set([...(selectedProject.memberIds || []), newuser.id])
      );
      
      await axiosInstance.put(`/api/projects/${selectedProject.id}`, {
        name: selectedProject.name,
        description: selectedProject.description,
        memberIds: updatedmemberids,
      });
      
      setSelectedProject({ ...selectedProject, memberIds: updatedmemberids });
      await fetchMembers();
    } catch (error) {
      console.error("Error adding member:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMember = async (userid: string, name: string) => {
    if (!selectedProject) return;
    if (!confirm(`Remove ${name} from project?`)) return;
    try {
      setLoading(true);
      const updatedmemberids = (selectedProject?.memberIds || []).filter(
        (id: string) => id !== userid
      );
      await axiosInstance.put(`/api/projects/${selectedProject.id}`, {
        name: selectedProject.name,
        description: selectedProject.description,
        memberIds: updatedmemberids,
      });
      setSelectedProject({ ...selectedProject, memberIds: updatedmemberids });
      await fetchMembers();
    } catch (error) {
      console.error("Error deleting member:", error);
    } finally {
      setLoading(false);
    }
  };

  // Group Map Configuration
  const groupMap = new Map<string, any[]>();
  
  if (Array.isArray(teamMembers)) {
    teamMembers.forEach((member: any) => {
      if (member) {
        let groupName = "Unassigned";
        if (typeof member.group === "string") {
          groupName = member.group;
        } else if (member.group && typeof member.group === "object" && member.group.name) {
          groupName = member.group.name;
        }

        if (!groupMap.has(groupName)) {
          groupMap.set(groupName, []);
        }
        groupMap.get(groupName)?.push(member);
      }
    });
  }

  const groups = Array.from(groupMap.keys());
  
  // Normalize mapped array data structure safely
  const normalizedMembers = (teamMembers || []).map((m: any) => {
    let groupString = "Unassigned";
    if (typeof m?.group === "string") {
      groupString = m.group;
    } else if (m?.group && typeof m.group === "object" && m.group.name) {
      groupString = m.group.name;
    }
    return {
      ...m,
      normalizedGroup: groupString
    };
  });

  const filteredMembers = selectedGroup
    ? normalizedMembers.filter((member: any) => member.normalizedGroup === selectedGroup)
    : normalizedMembers;

  return (
    <div className="p-8 h-full flex flex-col bg-[#F4F5F7] relative">
      {/* Dynamic Overlay Loader */}
      {loading && (
        <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-50">
          <p className="text-sm font-medium text-[#6B778C]">Updating team members…</p>
        </div>
      )}

      {/* Header View */}
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#172B4D]">Team Management</h1>
          <p className="text-[#5E6C84] text-sm mt-1">
            {teamMembers.length} total team members
          </p>
        </div>
        <Button
          className="bg-[#0052CC] text-white hover:bg-[#0747A6]"
          onClick={handleAddmember}
        >
          <UserPlus className="mr-2 h-4 w-4" />
          Add Member
        </Button>
      </header>

      {/* Group Filter Tags */}
      <div className="mb-6 flex flex-wrap gap-2">
        <Button
          variant={selectedGroup === null ? "default" : "outline"}
          onClick={() => setSelectedGroup(null)}
          className={selectedGroup === null ? "bg-[#0052CC] text-white hover:bg-[#0052CC]" : ""}
        >
          All Members
        </Button>
        {groups.map((group) => (
          <Button
            key={`group-tag-btn-${group}`}
            variant={selectedGroup === group ? "default" : "outline"}
            onClick={() => setSelectedGroup(group)}
            className={selectedGroup === group ? "bg-[#0052CC] text-white hover:bg-[#0052CC]" : ""}
          >
            {group}
          </Button>
        ))}
      </div>

      {/* Main Table Content */}
      <div className="flex-1 rounded-lg border bg-white overflow-y-auto shadow-sm">
        <Table>
          <TableHeader className="bg-[#F4F5F7] sticky top-0 z-10">
            <TableRow>
              <TableHead className="text-[#5E6C84] font-semibold">Name</TableHead>
              <TableHead className="text-[#5E6C84] font-semibold">Email</TableHead>
              <TableHead className="text-[#5E6C84] font-semibold">Role</TableHead>
              <TableHead className="text-[#5E6C84] font-semibold">Group</TableHead>
              <TableHead className="w-16" />
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredMembers.length > 0 ? (
              filteredMembers.map((member: any) => {
                if (!member || !member.id) return null;
                const firstLetter = member.name ? member.name[0] : "?";

                return (
                  <TableRow key={`member-row-item-${member.id}`} className="hover:bg-[#FAFBFC]">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={member.avatar} alt={member.name || "User Avatar"} />
                          <AvatarFallback className="bg-[#DFE1E6] text-[#42526E]">
                            {firstLetter}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-[#172B4D]">{member.name || "Unknown User"}</span>
                      </div>
                    </TableCell>

                    <TableCell className="text-[#42526E]">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-[#6B778C]" />
                        {member.email}
                      </div>
                    </TableCell>

                    <TableCell>
                      <Badge
                        className={
                          member.role === "ADMIN"
                            ? "bg-red-50 text-red-700 border-red-200"
                            : "bg-blue-50 text-blue-700 border-blue-200"
                        }
                      >
                        {member.role || "MEMBER"}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <Badge variant="outline" className="bg-[#EBECF0] text-[#42526E] border-none">
                        {member.normalizedGroup}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-[#6B778C] hover:text-red-600 hover:bg-red-50"
                        onClick={() => handleDeleteMember(member.id, member.name || "this user")}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-12 text-[#6B778C] text-sm">
                  No members found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default TeamPage;